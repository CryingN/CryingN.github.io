document.getElementById('contactBtn').addEventListener('click', function() {
	var dropdown = document.getElementById('contactDropdown');
	// 切换 .show 类来实现展开和隐藏
	dropdown.classList.toggle('show');

	// 动态改变按钮样式作为反馈
	if(dropdown.classList.contains('show')) {
		this.style.backgroundColor = 'var(--accent-color)';
		this.style.color = '#fff';
	} else {
		this.style.backgroundColor = 'none';
		this.style.background = 'none';
		this.style.color = 'var(--text-color)';
	}
});

