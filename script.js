document.addEventListener("DOMContentLoaded", function() {
    // 選取所有 ul li 裡面的 h3 元素
    const buttons = document.querySelectorAll("ul li h3");

    buttons.forEach(function(btn) {
        btn.addEventListener("click", function() {
            // 取得按鈕文字，並開啟對應的維基百科頁面
            const text = this.innerText.trim();
            let keyword = text;

            // 針對特定關鍵字進行明確對應，確保網址正確
            if (text.includes("蔗糖")) keyword = "蔗糖";
            else if (text.includes("咖啡因")) keyword = "咖啡因";
            else if (text.includes("綠原酸")) keyword = "綠原酸";

            // 使用 encodeURIComponent 進行編碼，避免中文亂碼問題
            window.open("https://zh.wikipedia.org/wiki/" + encodeURIComponent(keyword), "_blank");
        });
    });
});