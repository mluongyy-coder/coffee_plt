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
			<!-- 标题 -->
			<view class="page-title">请认领你的访客身份</view>

			<!-- 星座网格 -->
			<view class="zodiac-grid">
				<view 
					class="zodiac-item" 
					v-for="(item, index) in zodiacList" 
					:key="index"
					:class="{ active: selectedZodiac === item.id }"
					@click="selectZodiac(item.id)"
				>
					<!-- 此处替换为 static 文件夹下的素材 - 星座图标 -->
					<view class="zodiac-icon" :style="{ backgroundColor: item.color }"></view>
					<text class="zodiac-name">{{ item.name }}</text>
				</view>
			</view>

			<!-- 问题区域 -->
			<view class="question-section">
				<view class="question-title">2026你的愿望是？</view>
				<view class="input-wrapper">
					<textarea 
						class="wish-input" 
						placeholder="在此写下愿望..." 
						:value="wishText"
						@input="onWishInput"
						maxlength="50"
					></textarea>
					<view class="char-count">{{ wishText.length }}/50</view>
				</view>
			</view>

			<!-- 提交按钮 -->
			<view class="submit-button" @click="handleSubmit">
				<view class="button-icon"></view>
				<text class="button-text">翻开答案之书</text>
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
				selectedZodiac: '',
				wishText: '',
				zodiacList: [
					{ id: 'aries', name: '白羊', color: '#F5DEB3' },
					{ id: 'taurus', name: '金牛', color: '#D4A574' },
					{ id: 'gemini', name: '双子', color: '#B8956A' },
					{ id: 'cancer', name: '巨蟹', color: '#E8B86D' },
					{ id: 'leo', name: '狮子', color: '#D4A574' },
					{ id: 'virgo', name: '处女', color: '#F5DEB3' },
					{ id: 'libra', name: '天秤', color: '#E8D4B8' },
					{ id: 'scorpio', name: '天蝎', color: '#B8956A' },
					{ id: 'sagittarius', name: '射手', color: '#D4A574' },
					{ id: 'capricorn', name: '摩羯', color: '#F5DEB3' },
					{ id: 'aquarius', name: '水瓶', color: '#E8B86D' },
					{ id: 'pisces', name: '双鱼', color: '#D4A574' }
				]
			}
		},
		methods: {
			selectZodiac(id) {
				this.selectedZodiac = id
			},
			onWishInput(e) {
				this.wishText = e.detail.value
			},
			handleSubmit() {
				if (!this.selectedZodiac) {
					uni.showToast({
						title: '请选择星座',
						icon: 'none'
					})
					return
				}
				// 提交逻辑
				console.log('提交', this.selectedZodiac, this.wishText)
				
				// 跳转到生成页，传递数据
				const zodiacName = this.zodiacList.find(item => item.id === this.selectedZodiac)?.name || ''
				uni.navigateTo({
					url: `/pages/generate/generate?wish=${encodeURIComponent(this.wishText)}&zodiac=${encodeURIComponent(zodiacName)}`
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
		padding: 40rpx 48rpx 80rpx;
		display: flex;
		flex-direction: column;
	}

	/* 标题 */
	.page-title {
		font-size: 48rpx;
		color: #6B4423;
		font-weight: 600;
		text-align: center;
		margin-bottom: 60rpx;
		flex-shrink: 0;
	}

	/* 星座网格 */
	.zodiac-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 32rpx;
		margin-bottom: 60rpx;
		flex-shrink: 0;
	}

	.zodiac-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 16rpx;
		padding: 24rpx;
		background-color: #FFFFFF;
		border-radius: 24rpx;
		box-shadow: 0 4rpx 16rpx rgba(107, 68, 35, 0.08);
		transition: all 0.3s;
	}

	.zodiac-item.active {
		background-color: #FFF8E7;
		box-shadow: 0 8rpx 24rpx rgba(184, 149, 106, 0.3);
		transform: scale(1.05);
	}

	.zodiac-icon {
		width: 80rpx;
		height: 80rpx;
		border-radius: 50%;
	}

	.zodiac-name {
		font-size: 24rpx;
		color: #6B4423;
	}

	/* 问题区域 */
	.question-section {
		margin-bottom: 40rpx;
		flex-shrink: 0;
	}

	.question-title {
		font-size: 32rpx;
		color: #6B4423;
		font-weight: 500;
		text-align: center;
		margin-bottom: 32rpx;
	}

	.input-wrapper {
		position: relative;
		width: 100%;
		background-color: #FFFFFF;
		border-radius: 24rpx;
		padding: 32rpx;
		box-shadow: 0 4rpx 16rpx rgba(107, 68, 35, 0.08);
	}

	.wish-input {
		width: 100%;
		min-height: 200rpx;
		font-size: 28rpx;
		color: #6B4423;
		line-height: 44rpx;
	}

	.char-count {
		position: absolute;
		bottom: 24rpx;
		right: 32rpx;
		font-size: 24rpx;
		color: #B8956A;
	}

	/* 提交按钮 */
	.submit-button {
		width: 100%;
		height: 96rpx;
		background-color: #B8956A;
		border-radius: 48rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 8rpx 24rpx rgba(184, 149, 106, 0.3);
		flex-shrink: 0;
		margin-top: auto;
	}

	.button-icon {
		width: 40rpx;
		height: 40rpx;
		background-color: #6B4423;
		border-radius: 50%;
		margin-right: 16rpx;
	}

	.button-text {
		font-size: 32rpx;
		color: #FFFFFF;
		font-weight: 500;
	}
</style>
