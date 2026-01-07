// 載入課程資料
fetch('data.json')
  .then(response => {
    if (!response.ok) {
      throw new Error('無法載入 JSON 資料');
    }
    return response.json();
  })
  .then(data => {
    const form = document.getElementById('query-form');
    const result = document.getElementById('course-content');

    // 綁定表單提交事件
    form.addEventListener('submit', (event) => {
      event.preventDefault(); // 防止表單提交刷新頁面

      const grade = document.getElementById('grade').value;
      const subject = document.getElementById('subject').value;

      // 查詢資料
      if (data[grade] && data[grade][subject]) {
        result.textContent = data[grade][subject];
      } else {
        result.textContent = '查無資料，請確認選擇的年級和科目。';
      }
    });
  })
  .catch(error => {
    console.error('載入 JSON 時發生錯誤:', error);
    document.getElementById('course-content').textContent = '無法載入課程資料，請稍後再試。';
  });