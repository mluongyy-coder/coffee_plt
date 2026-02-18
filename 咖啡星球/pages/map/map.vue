<template>
	<view class="page">
		<!-- 自定义导航栏 -->
		<view class="custom-navbar" :style="{ paddingTop: statusBarHeight + 'px', height: totalNavHeight + 'px' }">
			<view class="navbar-content">
				<view class="navbar-title">探索咖啡星球文明</view>
				<!-- 此处替换为 static 文件夹下的素材 -->
				<view class="navbar-icon"></view>
			</view>
		</view>

		<!-- 页面内容 -->
		<view class="content" :style="{ paddingTop: totalNavHeight + 'px' }">
			<!-- 主图区域 -->
			<view class="main-image-wrapper">
				<!-- 装饰元素 -->
				<view class="decoration-stars">
					<!-- 此处替换为 static 文件夹下的素材 - 星星装饰 -->
					<view class="star-deco top-left"></view>
					<view class="star-deco top-right"></view>
					<view class="coffee-bean-deco left"></view>
					<view class="coffee-bean-deco right"></view>
					<view class="dot-deco"></view>
				</view>

				<!-- 主图 - 咖啡星球 -->
				<!-- 此处替换为 static 文件夹下的素材 - 咖啡星球插画 -->
				<view class="planet-image"></view>

				<!-- 底部装饰 -->
				<view class="decoration-bottom">
					<view class="star-deco bottom-left"></view>
					<view class="coffee-bean-deco bottom"></view>
				</view>
			</view>

			<!-- 提示卡片 -->
			<view class="tip-card">
				<view class="tip-icon">
					<!-- 此处替换为 static 文件夹下的素材 - 爱心图标 -->
					<view class="heart-icon"></view>
					<!-- 此处替换为 static 文件夹下的素材 - 星星图标 -->
					<view class="star-small"></view>
				</view>
				<view class="tip-text">有些事情就像这一张相纸，在黑暗中沉淀越久，显影时的回甘就越醇厚。</view>
			</view>

			<!-- 活动提示 -->
			<view class="activity-tip">
				<text class="tip-diamond">◆</text>
				<text class="tip-label">限量</text>
				<text class="tip-value">1000</text>
				<text class="tip-label">份拼图冰箱贴</text>
				<text class="tip-diamond">◆</text>
			</view>

			<!-- 领取按钮 -->
			<view class="claim-button" @click="handleClaim">
				<text class="button-text">关注小红书领取</text>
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
			handleClaim() {
				// 领取逻辑
				console.log('关注小红书领取')
			}
		}
	}
</script>

<style scoped>
	.page {
		width: 100%;
		min-height: 100vh;
		background-color: #F5EFE0;
	}

	/* 自定义导航栏 */
	.custom-navbar {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		background-color: #F5EFE0;
		z-index: 999;
	}

	.navbar-content {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 32rpx;
		height: 100%;
	}

	.navbar-title {
		font-size: 36rpx;
		color: #6B4423;
		font-weight: 600;
	}

	.navbar-icon {
		width: 80rpx;
		height: 80rpx;
		border-radius: 50%;
		background-color: #B8956A;
	}

	/* 页面内容 */
	.content {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 60rpx 48rpx 80rpx;
	}

	/* 主图区域 */
	.main-image-wrapper {
		position: relative;
		width: 100%;
		height: 900rpx;
		margin-bottom: 60rpx;
	}

	/* 装饰元素 */
	.decoration-stars {
		position: absolute;
		width: 100%;
		height: 100%;
		z-index: 1;
	}

	.star-deco {
		position: absolute;
		width: 48rpx;
		height: 48rpx;
		background-color: #E8B86D;
		clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
	}

	.star-deco.top-left {
		top: 80rpx;
		left: 40rpx;
	}

	.star-deco.top-right {
		top: 40rpx;
		right: 80rpx;
	}

	.star-deco.bottom-left {
		bottom: 120rpx;
		left: 20rpx;
		width: 40rpx;
		height: 40rpx;
	}

	.coffee-bean-deco {
		position: absolute;
		width: 60rpx;
		height: 80rpx;
		background-color: #6B4423;
		border-radius: 50%;
	}

	.coffee-bean-deco.left {
		top: 200rpx;
		left: 20rpx;
		transform: rotate(-20deg);
	}

	.coffee-bean-deco.right {
		top: 160rpx;
		right: 40rpx;
		width: 70rpx;
		height: 90rpx;
	}

	.coffee-bean-deco.bottom {
		bottom: 80rpx;
		right: 60rpx;
	}

	.dot-deco {
		position: absolute;
		width: 24rpx;
		height: 24rpx;
		border-radius: 50%;
		background-color: #B8956A;
		top: 120rpx;
		right: 160rpx;
	}

	/* 主图 - 咖啡星球 */
	.planet-image {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: 600rpx;
		height: 600rpx;
		background: radial-gradient(circle at 40% 40%, #E8D4B8, #D4A574, #B8956A);
		border-radius: 50%;
		box-shadow: 0 16rpx 48rpx rgba(107, 68, 35, 0.25);
		z-index: 2;
	}

	/* 提示卡片 */
	.tip-card {
		position: relative;
		width: 100%;
		padding: 32rpx;
		background-color: #FFFFFF;
		border-radius: 24rpx;
		box-shadow: 0 8rpx 24rpx rgba(107, 68, 35, 0.1);
		margin-bottom: 40rpx;
	}

	.tip-icon {
		position: absolute;
		top: -16rpx;
		left: 32rpx;
		display: flex;
		gap: 16rpx;
	}

	.heart-icon {
		width: 40rpx;
		height: 40rpx;
		background-color: #E85D75;
		transform: rotate(45deg);
	}

	.star-small {
		width: 32rpx;
		height: 32rpx;
		background-color: #E8B86D;
		clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
	}

	.tip-text {
		font-size: 28rpx;
		color: #6B4423;
		line-height: 44rpx;
		margin-top: 24rpx;
	}

	/* 活动提示 */
	.activity-tip {
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 40rpx;
	}

	.tip-diamond {
		font-size: 24rpx;
		color: #E85D75;
		margin: 0 12rpx;
	}

	.tip-label {
		font-size: 28rpx;
		color: #E85D75;
	}

	.tip-value {
		font-size: 32rpx;
		color: #E85D75;
		font-weight: 600;
		margin: 0 8rpx;
	}

	/* 领取按钮 */
	.claim-button {
		width: 600rpx;
		height: 96rpx;
		background-color: #E85D75;
		border-radius: 48rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 8rpx 24rpx rgba(232, 93, 117, 0.3);
	}

	.button-text {
		font-size: 32rpx;
		color: #FFFFFF;
		font-weight: 500;
	}
</style>
