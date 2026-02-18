<template>
	<view class="page">
		<!-- 自定义导航栏 -->
		<view class="custom-navbar" :style="{ paddingTop: statusBarHeight + 'px', height: totalNavHeight + 'px' }">
			<view class="navbar-content">
				<view class="navbar-title">咖啡探险家</view>
				<view class="navbar-icon"></view>
			</view>
		</view>

		<!-- 页面内容 -->
		<view class="content">
			<!-- 拍立得相机容器 -->
			<view class="camera-container" :class="{ 'camera-exit': cameraExit }">
				<!-- 相机主体 -->
				<view class="camera-body">
					<image class="camera-image" src="/static/camera.png" mode="widthFix"></image>
					
					<!-- 出纸口（物理位置） -->
					<view class="camera-slot">
						<!-- 相纸卡片 - 从这里吐出 -->
						<view class="polaroid-card" :class="{ 'card-eject': cardEject, 'card-center': cardCenter }">
							<image class="card-background" src="/static/paper_bg.png" mode="aspectFill"></image>
							
							<!-- 卡片内容 -->
							<view class="card-content">
								<!-- 顶部信息栏 -->
								<view class="card-header">
									<text class="card-brand">COFFEE PLANET</text>
									<text class="card-id">{{ generatedID }}</text>
								</view>

								<!-- 中部插画区 -->
								<view class="card-illustration">
									<image class="illustration-image" :src="illustrationUrl" mode="aspectFit"></image>
								</view>

								<!-- 答案之书回应 -->
								<view class="card-answer">
									<view class="answer-title">答案之书回应</view>
									<text class="answer-text">{{ generatedAnswer }}</text>
								</view>

								<!-- 愿望区 -->
								<view class="card-wish">
									<view class="wish-label">愿望</view>
									<text class="wish-text">"{{ originalWish }}"</text>
								</view>

								<!-- 底部认证信息 -->
								<view class="card-footer">
									<image class="user-avatar" :src="avatarUrl" mode="aspectFill"></image>
									<view class="user-info">
										<text class="user-name">{{ nickName }}</text>
										<text class="user-zodiac">{{ zodiacCoord }}</text>
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>

				<!-- 答案之书回应文字（相机下方） -->
				<view class="camera-description">
					<view class="desc-title">答案之书回应</view>
					<view class="desc-text">有些事情就像这一张相纸，在黑暗中沉淀越久，显影时的回甘就越醇厚。</view>
				</view>
			</view>

			<!-- 操作按钮面板 -->
			<view class="action-panel" :class="{ 'panel-show': panelShow }">
				<view class="action-buttons">
					<view class="action-button secondary" @click="handleSave">
						<view class="button-icon download"></view>
						<text class="button-text">保存卡片</text>
					</view>

					<view class="action-button secondary" @click="handleShare">
						<view class="button-icon share"></view>
						<text class="button-text">转发好友</text>
					</view>
				</view>

				<view class="primary-button" @click="handleExplore">
					<view class="button-icon coffee"></view>
					<text class="button-text">探索星球全貌</text>
				</view>
			</view>

			<!-- 生成按钮（初始状态） -->
			<view class="generate-button" v-if="!isGenerating" @click="handleGenerate">
				<text class="generate-text">生成我的答案之书</text>
			</view>
		</view>
	</view>
</template>

<script>
	import layout from '@/utils/layout.js'
	
	export default {
		data() {
			return {
				statusBarHeight: layout.statusBarHeight,
				totalNavHeight: layout.totalNavHeight,
				
				// 动画状态控制
				isGenerating: false,
				cardEject: false,      // Phase 1: 相纸吐出
				cameraExit: false,     // Phase 2: 相机退场
				cardCenter: false,     // Phase 3: 卡片定格
				panelShow: false,      // Phase 3: 按钮面板显示
				
				// 生成的动态数据
				generatedID: '#00888',
				generatedAnswer: '有些事情就像这一张相纸，在黑暗中沉淀越久，显影时的回甘就越醇厚。',
				originalWish: '希望2026年能够实现所有的梦想',
				illustrationUrl: '/static/zodiac_sheep.png',
				avatarUrl: '/static/avatar_default.png',
				nickName: '咖啡星球访客',
				zodiacCoord: '白羊座 · 东经120°'
			}
		},
		
		onLoad(options) {
			// 接收上一页传递的数据
			if (options.wish) {
				this.originalWish = decodeURIComponent(options.wish)
			}
			if (options.zodiac) {
				this.zodiacCoord = decodeURIComponent(options.zodiac)
			}
			
			// 页面载入后延迟 2 秒自动跳转到结果页
			setTimeout(() => {
				uni.redirectTo({
					url: '/pages/result/result'
				})
			}, 2000)
		},
		
		methods: {
			handleGenerate() {
				this.isGenerating = true
				
				// 模拟生成数据（实际应该调用后端接口）
				this.generateData()
				
				// Phase 1: 相纸吐出（3.2秒）
				setTimeout(() => {
					this.cardEject = true
				}, 100)
				
				// Phase 2: 相机退场（1.0秒，在3.2秒后开始）
				setTimeout(() => {
					this.cameraExit = true
				}, 3300)
				
				// Phase 3: 卡片定格 + 按钮面板淡入（与相机退场同时开始）
				setTimeout(() => {
					this.cardCenter = true
				}, 3300)
				
				setTimeout(() => {
					this.panelShow = true
				}, 3800)
			},
			
			generateData() {
				// 模拟生成随机ID
				const randomId = Math.floor(Math.random() * 99999).toString().padStart(5, '0')
				this.generatedID = `#${randomId}`
				
				// 这里可以调用后端接口获取答案
				// uni.request({ ... })
			},
			
			handleSave() {
				uni.showToast({
					title: '保存成功',
					icon: 'success'
				})
			},
			
			handleShare() {
				uni.showShareMenu({
					withShareTicket: true
				})
			},
			
			handleExplore() {
				uni.navigateTo({
					url: '/pages/map/map'
				})
			}
		}
	}
</script>

<style scoped>
	.page {
		width: 100%;
		height: 100vh;
		overflow: hidden;
		background-color: #F5EFE0;
		display: flex;
		flex-direction: column;
	}

	/* 自定义导航栏 */
	.custom-navbar {
		background-color: #F5EFE0;
		flex-shrink: 0;
	}

	.navbar-content {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		padding: 0 32rpx;
		height: 100%;
	}

	.navbar-title {
		font-size: 32rpx;
		color: #6B4423;
		font-weight: 500;
		margin-right: 16rpx;
	}

	.navbar-icon {
		width: 60rpx;
		height: 60rpx;
		border-radius: 50%;
		background-color: #B8956A;
	}

	/* 页面内容 */
	.content {
		flex: 1;
		overflow: hidden;
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 60rpx 48rpx 120rpx;
	}

	/* 相机容器 */
	.camera-container {
		position: relative;
		width: 640rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
		transition: transform 1s cubic-bezier(0.68, -0.55, 0.265, 1.55);
	}

	/* Phase 2: 相机退场动画 */
	.camera-container.camera-exit {
		animation: cameraExit 1s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
	}

	@keyframes cameraExit {
		0% {
			transform: translateY(0);
			opacity: 1;
		}
		100% {
			transform: translateY(150%);
			opacity: 0;
		}
	}

	/* 相机主体 */
	.camera-body {
		position: relative;
		width: 640rpx;
		height: 640rpx;
	}

	.camera-image {
		width: 100%;
		height: 100%;
		display: block;
	}

	/* 相机描述文字 */
	.camera-description {
		margin-top: 40rpx;
		padding: 0 32rpx;
		text-align: center;
	}

	.desc-title {
		font-size: 32rpx;
		color: #B8956A;
		font-weight: 500;
		margin-bottom: 16rpx;
	}

	.desc-text {
		font-size: 28rpx;
		color: #6B4423;
		line-height: 44rpx;
	}

	/* 出纸口（物理位置 - 相机顶部中央） */
	.camera-slot {
		position: absolute;
		top: 0;
		left: 50%;
		transform: translateX(-50%);
		width: 460rpx;
		height: 0;
		z-index: 10;
	}

	/* 拍立得相纸卡片 */
	.polaroid-card {
		position: absolute;
		bottom: 0;
		left: 50%;
		transform: translateX(-50%);
		width: 460rpx;
		height: 580rpx;
		background-color: #FFFFFF;
		border-radius: 16rpx;
		box-shadow: 0 16rpx 48rpx rgba(107, 68, 35, 0.25);
		overflow: hidden;
		opacity: 0;
	}

	.card-background {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 0;
	}

	/* Phase 1: 相纸吐出动画（3.2秒） */
	.polaroid-card.card-eject {
		animation: cardEject 3.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
	}

	@keyframes cardEject {
		0% {
			transform: translateX(-50%) translateY(0);
			opacity: 0;
		}
		10% {
			opacity: 1;
		}
		100% {
			transform: translateX(-50%) translateY(-609rpx);
			opacity: 1;
		}
	}

	/* Phase 3: 卡片定格到屏幕中央 */
	.polaroid-card.card-center {
		position: fixed;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%) !important;
		animation: cardCenter 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
		z-index: 100;
	}

	@keyframes cardCenter {
		0% {
			transform: translate(-50%, -80%);
			opacity: 1;
		}
		100% {
			transform: translate(-50%, -50%);
			opacity: 1;
		}
	}

	/* 卡片内容 */
	.card-content {
		position: relative;
		width: 100%;
		height: 100%;
		padding: 32rpx;
		z-index: 1;
		display: flex;
		flex-direction: column;
	}

	/* 卡片顶部 */
	.card-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 24rpx;
	}

	.card-brand {
		font-size: 22rpx;
		color: #6B4423;
		font-weight: 600;
		letter-spacing: 1rpx;
	}

	.card-id {
		font-size: 22rpx;
		color: #B8956A;
		font-weight: 500;
	}

	/* 插画区 */
	.card-illustration {
		width: 100%;
		height: 240rpx;
		background-color: #FFF8E7;
		border-radius: 12rpx;
		margin-bottom: 24rpx;
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.illustration-image {
		width: 100%;
		height: 100%;
	}

	/* 答案区 */
	.card-answer {
		margin-bottom: 20rpx;
	}

	.answer-title {
		font-size: 24rpx;
		color: #B8956A;
		font-weight: 500;
		margin-bottom: 8rpx;
	}

	.answer-text {
		font-size: 22rpx;
		color: #6B4423;
		line-height: 36rpx;
		display: block;
	}

	/* 愿望区 */
	.card-wish {
		margin-bottom: 24rpx;
	}

	.wish-label {
		font-size: 24rpx;
		color: #B8956A;
		font-weight: 500;
		margin-bottom: 8rpx;
	}

	.wish-text {
		font-size: 22rpx;
		color: #6B4423;
		line-height: 36rpx;
		font-style: italic;
		display: block;
	}

	/* 底部认证 */
	.card-footer {
		display: flex;
		align-items: center;
		gap: 16rpx;
		margin-top: auto;
		padding-top: 20rpx;
		border-top: 1rpx solid #E8D4B8;
	}

	.user-avatar {
		width: 48rpx;
		height: 48rpx;
		border-radius: 50%;
		background-color: #B8956A;
	}

	.user-info {
		display: flex;
		flex-direction: column;
		gap: 4rpx;
	}

	.user-name {
		font-size: 22rpx;
		color: #6B4423;
		font-weight: 500;
	}

	.user-zodiac {
		font-size: 20rpx;
		color: #B8956A;
	}

	/* 操作按钮面板 */
	.action-panel {
		position: fixed;
		bottom: 80rpx;
		left: 48rpx;
		right: 48rpx;
		opacity: 0;
		transform: translateY(40rpx);
		transition: all 0.6s ease;
		z-index: 101;
	}

	/* Phase 3: 按钮面板淡入 */
	.action-panel.panel-show {
		opacity: 1;
		transform: translateY(0);
	}

	.action-buttons {
		display: flex;
		gap: 24rpx;
		margin-bottom: 24rpx;
	}

	.action-button {
		flex: 1;
		height: 88rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 44rpx;
		box-shadow: 0 4rpx 16rpx rgba(107, 68, 35, 0.15);
	}

	.action-button.secondary {
		background-color: #FFFFFF;
		border: 4rpx solid #B8956A;
	}

	.button-icon {
		width: 40rpx;
		height: 40rpx;
		margin-right: 12rpx;
		border-radius: 50%;
	}

	.button-icon.download {
		background-color: #B8956A;
	}

	.button-icon.share {
		background-color: #E8B86D;
	}

	.button-icon.coffee {
		background-color: #FFFFFF;
	}

	.button-text {
		font-size: 28rpx;
		color: #6B4423;
		font-weight: 500;
	}

	/* 主按钮 */
	.primary-button {
		width: 100%;
		height: 96rpx;
		background-color: #B8956A;
		border-radius: 48rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 8rpx 24rpx rgba(184, 149, 106, 0.3);
	}

	.primary-button .button-text {
		color: #FFFFFF;
	}

	/* 生成按钮（初始状态） */
	.generate-button {
		position: fixed;
		bottom: 80rpx;
		left: 48rpx;
		right: 48rpx;
		height: 96rpx;
		background-color: #B8956A;
		border-radius: 48rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 8rpx 24rpx rgba(184, 149, 106, 0.3);
		z-index: 10;
	}

	.generate-text {
		font-size: 32rpx;
		color: #FFFFFF;
		font-weight: 500;
	}
</style>
