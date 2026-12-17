function generateNewsArticles() {
    //CALLED BY LANGUAGES.JS ONLY
    //news text, treat this separately,
    //newsText is defined in newsPage/newsData.js
    const newsFrame = document.getElementById("news_contentFrame"); 
    let newsFrameHtml = "";
    for (let entryId = newsText.length - 1; entryId >= 0; entryId--) {
        const entry = newsText[entryId];
        let titleText = "";
        let mainText = "";
        if (languageMode == LANG_EN) {
            titleText = entry.title.english;
            mainText = entry.text.english;
        } else if (languageMode == LANG_TRADCH) {
            titleText = entry.title.tradChinese;
            mainText = entry.text.tradChinese;
        } else if (languageMode == LANG_SIMPCH) {
            titleText = entry.title.simpChinese;
            mainText = entry.text.simpChinese;
        }

        newsFrameHtml += "<div class=\"news_entryBox\">";
        const rawPhotos = entry.photos ?? entry.photo;
        const photoList = (Array.isArray(rawPhotos) ? rawPhotos : [rawPhotos])
            .filter((url) => typeof url === "string" && url.trim() !== "")
            .map((url) => url.trim());
        if (photoList.length > 0) {
            const safeAltText = titleText.replace(/<[^>]*>/g, " ").replace(/"/g, "&quot;").trim();
            newsFrameHtml += "<div class=\"news_bannerFrame\">";
            for (let photoId = 0; photoId < photoList.length; photoId++) {
                const safePhotoUrl = photoList[photoId].replace(/"/g, "&quot;");
                newsFrameHtml += "<img class=\"news_bannerPhoto\" src=\"" + safePhotoUrl + "\" alt=\"" + safeAltText + "\">";
            }
            newsFrameHtml += "</div>";
        }
        newsFrameHtml += "<div class=\"news_entryContent\">";
        newsFrameHtml += "<div class=\"news_entryDate\"><p class=\"news_dateText small_text\">";
        newsFrameHtml += entry.date;
        newsFrameHtml += "</p></div><h2 class=\"news_titleText title_text_2\">";
        newsFrameHtml += titleText;
        newsFrameHtml += "</h2><p class=\"news_mainText default_text\">";
        newsFrameHtml += mainText;
        newsFrameHtml += "</p>";
        if (entry.instagram != null && entry.instagram.trim() !== "") {
            newsFrameHtml += "<div style=\"min-width: 50% !important; max-width: 90% !important; margin: auto; display: flex; justify-content: center;\">" + entry.instagram + "</div>";
        }
        newsFrameHtml += "</div></div>";
    }
    newsFrame.innerHTML = newsFrameHtml;
}