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
			<!-- 访客编号 -->
			<view class="visitor-number">
				<text class="number-label">第</text>
				<text class="number-value">00</text>
				<text class="number-label">位咖啡星球访客</text>
			</view>

			<!-- 欢迎标题 -->
			<view class="welcome-title">欢迎来到咖啡星球</view>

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
					<view class="dot-deco small"></view>
				</view>
			</view>

			<!-- 授权按钮 -->
			<view class="auth-button" @click="handleAuth">
				<view class="button-icon"></view>
				<text class="button-text">微信授权登陆</text>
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
			handleAuth() {
				// 授权登录逻辑
				console.log('授权登录')
				// 跳转到身份选择页
				uni.navigateTo({
					url: '/pages/identity/identity'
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
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 60rpx 48rpx 80rpx;
	}

	/* 访客编号 */
	.visitor-number {
		display: flex;
		align-items: center;
		margin-bottom: 32rpx;
	}

	.number-label {
		font-size: 28rpx;
		color: #B8956A;
	}

	.number-value {
		font-size: 32rpx;
		color: #B8956A;
		font-weight: 600;
		margin: 0 8rpx;
	}

	/* 欢迎标题 */
	.welcome-title {
		font-size: 48rpx;
		color: #6B4423;
		font-weight: 600;
		margin-bottom: 80rpx;
		letter-spacing: 2rpx;
	}

	/* 主图区域 */
	.main-image-wrapper {
		position: relative;
		width: 100%;
		flex: 1;
		min-height: 400rpx;
		margin-bottom: 60rpx;
		display: flex;
		align-items: center;
		justify-content: center;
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

	.dot-deco.small {
		width: 16rpx;
		height: 16rpx;
		bottom: 200rpx;
		left: 100rpx;
	}

	/* 主图 - 咖啡星球 */
	.planet-image {
		width: 600rpx;
		height: 600rpx;
		max-width: 90%;
		max-height: 90%;
		background: radial-gradient(circle at 40% 40%, #E8D4B8, #D4A574, #B8956A);
		border-radius: 50%;
		box-shadow: 0 16rpx 48rpx rgba(107, 68, 35, 0.25);
		z-index: 2;
	}

	/* 授权按钮 */
	.auth-button {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 600rpx;
		height: 96rpx;
		background-color: #07C160;
		border-radius: 48rpx;
		box-shadow: 0 8rpx 24rpx rgba(7, 193, 96, 0.3);
	}

	.button-icon {
		width: 48rpx;
		height: 48rpx;
		background-color: #FFFFFF;
		border-radius: 50%;
		margin-right: 16rpx;
	}

	.button-text {
		font-size: 32rpx;
		color: #FFFFFF;
		font-weight: 500;
	}
</style>
