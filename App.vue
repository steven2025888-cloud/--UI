<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style  lang="scss">
	/* 全局导入字体文件（必须在全局导入，scoped 中不生效） */
	@import "@/uni_modules/zhimo-ui/styles/fonts-local.css";
	@import "@/uni_modules/zhimo-ui/styles/app-font.css";

	@import "@/uni_modules/zhimo-ui/common/zhimo.scss";
	page{
		// background-color: #f1f4fa;
	}
	/*每个页面公共css */
</style>
