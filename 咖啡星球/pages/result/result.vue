<template>
	<view class="page">
		<!-- 自定义导航栏 -->
		<view class="custom-navbar" :style="{ paddingTop: statusBarHeight + 'px', height: totalNavHeight + 'px' }">
			<view class="navbar-content">
				<view class="navbar-title">咖啡探险家</view>
				<!-- 此处替换为 static 文件夹下的素材 -->
				<view class="navbar-icon"></view>
			</view>
		</view>

		<!-- 页面内容 -->
		<view class="content">
			<!-- 结果卡片 -->
			<view class="result-card">
				<!-- 卡片头部 -->
				<view class="card-header">
					<view class="header-logo">
						<!-- 此处替换为 static 文件夹下的素材 - logo -->
						<view class="logo-icon"></view>
					</view>
					<text class="header-title">咖啡探险家</text>
					<!-- 此处替换为 static 文件夹下的素材 - 咖啡豆装饰 -->
					<view class="header-bean"></view>
				</view>

				<!-- 拍立得相框 -->
				<view class="polaroid-wrapper">
					<view class="polaroid-frame">
						<!-- 装饰元素 -->
						<view class="frame-decoration">
							<!-- 此处替换为 static 文件夹下的素材 - 爱心装饰 -->
							<view class="heart-deco left"></view>
							<!-- 此处替换为 static 文件夹下的素材 - 咖啡豆装饰 -->
							<view class="bean-deco left"></view>
							<!-- 此处替换为 static 文件夹下的素材 - 星星装饰 -->
							<view class="star-deco right-top"></view>
							<view class="star-deco right-bottom"></view>
						</view>

						<!-- 主图 - 星座形象 -->
						<!-- 此处替换为 static 文件夹下的素材 - 星座插画 -->
						<view class="zodiac-image"></view>

						<!-- 底部装饰 -->
						<view class="frame-bottom-deco">
							<!-- 此处替换为 static 文件夹下的素材 - 咖啡杯装饰 -->
							<view class="coffee-cup"></view>
						</view>
					</view>

					<!-- 互动按钮 -->
					<view class="interaction-buttons">
						<!-- 此处替换为 static 文件夹下的素材 - 爱心图标 -->
						<view class="interact-btn like"></view>
						<!-- 此处替换为 static 文件夹下的素材 - 评论图标 -->
						<view class="interact-btn comment"></view>
						<!-- 此处替换为 static 文件夹下的素材 - 分享图标 -->
						<view class="interact-btn share"></view>
					</view>
				</view>

				<!-- 文字内容 */
				<view class="text-content">
					<view class="content-section">
						<view class="section-title">答案之书回应</view>
						<view class="section-text">有些事情就像这一张相纸，在黑暗中沉淀越久，显影时的回甘就越醇厚。有些事情就像这一张相纸，在黑暗中沉淀越久。</view>
					</view>

					<view class="divider"></view>

					<view class="content-section">
						<view class="section-title">愿望</view>
						<view class="section-text">有些事情就像这一张相纸，在黑暗中沉淀越久，显影时的回甘就越醇厚。有些</view>
					</view>
				</view>

				<!-- 装饰元素 -->
				<view class="card-decoration">
					<!-- 此处替换为 static 文件夹下的素材 - 星星装饰 -->
					<view class="star-deco-bottom"></view>
				</view>
			</view>

			<!-- 底部按钮组 -->
			<view class="bottom-buttons">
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
	</view>
</template>

<script>
	import layout from '@/utils/layout.js'
	
	export default {
		data() {
			return {
				statusBarHeight: layout.statusBarHeight,
				totalNavHeight: layout.totalNavHeight
			}
		},
		methods: {
			handleSave() {
				console.log('保存卡片')
				uni.showToast({
					title: '保存成功',
					icon: 'success'
				})
			},
			handleShare() {
				console.log('转发好友')
				// 点击分享按钮跳转到地图页
				uni.navigateTo({
					url: '/pages/map/map'
				})
			},
			handleExplore() {
				console.log('探索星球全貌')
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
		overflow-y: auto;
		padding: 40rpx 32rpx 80rpx;
	}

	/* 结果卡片 */
	.result-card {
		position: relative;
		width: 100%;
		padding: 48rpx 32rpx;
		background-color: #FFFFFF;
		border: 8rpx solid #6B4423;
		border-radius: 32rpx;
		margin-bottom: 48rpx;
		box-shadow: 0 8rpx 24rpx rgba(107, 68, 35, 0.15);
	}

	/* 卡片头部 */
	.card-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 32rpx;
	}

	.header-logo {
		display: flex;
		align-items: center;
		gap: 12rpx;
	}

	.logo-icon {
		width: 48rpx;
		height: 48rpx;
		border-radius: 50%;
		background-color: #B8956A;
	}

	.header-title {
		flex: 1;
		font-size: 28rpx;
		color: #6B4423;
		font-weight: 500;
		margin-left: 12rpx;
	}

	.header-bean {
		width: 40rpx;
		height: 52rpx;
		background-color: #6B4423;
		border-radius: 50%;
	}

	/* 拍立得相框 */
	.polaroid-wrapper {
		margin-bottom: 32rpx;
	}

	.polaroid-frame {
		position: relative;
		width: 100%;
		height: 600rpx;
		background: linear-gradient(135deg, #FFF8E7 0%, #F5EFE0 100%);
		border: 6rpx solid #6B4423;
		border-radius: 16rpx;
		margin-bottom: 24rpx;
		overflow: hidden;
	}

	/* 装饰元素 */
	.frame-decoration {
		position: absolute;
		width: 100%;
		height: 100%;
		z-index: 1;
	}

	.heart-deco {
		position: absolute;
		width: 32rpx;
		height: 32rpx;
		background-color: #E85D75;
		transform: rotate(45deg);
	}

	.heart-deco.left {
		top: 32rpx;
		left: 32rpx;
	}

	.bean-deco {
		position: absolute;
		width: 40rpx;
		height: 52rpx;
		background-color: #6B4423;
		border-radius: 50%;
	}

	.bean-deco.left {
		bottom: 32rpx;
		left: 32rpx;
	}

	.star-deco {
		position: absolute;
		width: 32rpx;
		height: 32rpx;
		background-color: #E8B86D;
		clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
	}

	.star-deco.right-top {
		top: 32rpx;
		right: 32rpx;
	}

	.star-deco.right-bottom {
		bottom: 80rpx;
		right: 48rpx;
	}

	/* 主图 - 星座形象 */
	.zodiac-image {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: 400rpx;
		height: 400rpx;
		background: radial-gradient(circle, #FFFFFF, #F5DEB3);
		border-radius: 50%;
		z-index: 2;
	}

	/* 底部装饰 */
	.frame-bottom-deco {
		position: absolute;
		bottom: 32rpx;
		right: 32rpx;
		z-index: 3;
	}

	.coffee-cup {
		width: 60rpx;
		height: 60rpx;
		background-color: #B8956A;
		border-radius: 8rpx;
	}

	/* 互动按钮 */
	.interaction-buttons {
		display: flex;
		gap: 32rpx;
		padding: 0 16rpx;
	}

	.interact-btn {
		width: 48rpx;
		height: 48rpx;
		background-color: #E85D75;
		border-radius: 50%;
	}

	.interact-btn.like {
		background-color: #E85D75;
	}

	.interact-btn.comment {
		background-color: #B8956A;
		border-radius: 12rpx;
	}

	.interact-btn.share {
		background-color: #6B4423;
	}

	/* 文字内容 */
	.text-content {
		padding: 0 16rpx;
	}

	.content-section {
		margin-bottom: 32rpx;
	}

	.section-title {
		font-size: 28rpx;
		color: #B8956A;
		font-weight: 500;
		margin-bottom: 12rpx;
	}

	.section-text {
		font-size: 26rpx;
		color: #6B4423;
		line-height: 40rpx;
	}

	.divider {
		width: 100%;
		height: 2rpx;
		background-color: #E8D4B8;
		margin: 24rpx 0;
	}

	/* 卡片装饰 */
	.card-decoration {
		position: absolute;
		bottom: 32rpx;
		right: 32rpx;
	}

	.star-deco-bottom {
		width: 40rpx;
		height: 40rpx;
		background-color: #E8B86D;
		clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
	}

	/* 底部按钮组 */
	.bottom-buttons {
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
</style>
