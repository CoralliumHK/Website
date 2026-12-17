// FORMAT FOR EACH ENTRY:
// {
//     date: "<DATE>",
//     title: {
//         english: "<ENGLISH TITLE>",
//         tradChinese: "<TRADITIONAL CHINESE TITLE>",
//         simpChinese: "<SIMPLIFIED CHINESE TITLE>"
//     },
//     text: {
//         english: "<ENGLISH MAIN TEXT>",
//         tradChinese: "<TRADITIONAL CHINESE MAIN TEXT>",
//         simpChinese: "<SIMPLIFIED CHINESE MAIN TEXT>"
//     },
//     photos: [
//         "<PHOTO 1 LINK OR PATH (e.g. 'media/newsPage/banner.jpg' or 'https://...')>",
//         "<PHOTO 2 LINK OR PATH (optional, add more and the banner resizes automatically)>"
//     ], // leave empty [] or null for no banner photos
//     instagram: "<INSTAGRAM EMBED HTML, OR null>"
// }

const newsText = [
    {
        date: "Sep 22 2026",
        title: {
            english: "Open day",
            tradChinese: "開放日",
            simpChinese: "开放日"
        },
        text: {
            english: "December 12th is Open day! On Open day, we will host events in the Secondary campus, including a cookie sale to finance new purchases. A proposal for a stall on Open day has been approved, where we will educate about marine ecosystems.",
            tradChinese: "12月12日是開放日！開放日當天，我們將在中學校區舉辦活動，包括餅乾義賣，為新採購籌款。開放日攤位的提案已獲批准，屆時我們將在攤位上科普海洋生態系統。",
            simpChinese: "12月12日是开放日！开放日当天，我们将在中学校区举办活动，包括饼干义卖，为新采购筹款。开放日摊位的提案已获批准，届时我们将在摊位上科普海洋生态系统。"
        },
        photos: [],
        instagram: null
    },
    {
        date: "Oct 31 2026",
        title: {
            english: "Corarticle",
            tradChinese: "Corarticle",
            simpChinese: "Corarticle"
        },
        text: {
            english: "We\'re excited to announce a brand-new article writing campaign from our Public Relations (PR) Department, Corarticle! From researching, drafting, and editing, this is a fully student written iniative dedicated to raising awareness of coral conservation among local and international communites near and far! At the end of each month, one new article will be posted. Each article will share a multitude of fun facts and insights about coral reefs. Not only that, but they will illustrate the threats corals face, and the everyday actions we can take to can help the greater conservation effort! So drop a follow at <a href=\"https://www.instagram.com/p/DfG7izPhfu1/?utm_source=ig_web_copy_link&psln=MzRlODBiNWFlZA%3D%3D&srtk=MzRlODBiNWFlZA%3D%3D&wa_status_inline=true\">our instagram</a> and stay tuned for our very first article, dropping at the end of this month!",
            tradChinese: "我們的公共關係（PR）部推出了一項全新的文章寫作活動——Corarticle！從研究、起草到編輯，這是一份完全由學生撰寫的文章，旨在提高遠近本地及國際社區對珊瑚保護的意識！我們將於每月月底將發佈一篇新文章，與普羅大眾分享大量關於珊瑚礁的有趣事實和見解。不僅如此，我們還將說明珊瑚面臨的威脅，以及世界公民可以採取的日常行動，以助力更廣泛的保護工作！請在<a href=\"https://www.instagram.com/p/DfG7izPhfu1/?utm_source=ig_web_copy_link&psln=MzRlODBiNWFlZA%3D%3D&srtk=MzRlODBiNWFlZA%3D%3D&wa_status_inline=true\">我們的Instagram</a>上點個關注，敬請期待我們發佈的文章！",
            simpChinese: "我们的公共关系（PR）部推出了一项全新的文章写作活动——Corarticle！从研究、起草到编辑，这是一份完全由学生撰写的文章，旨在提高远近本地及国际社区对珊瑚保护的意识！我們將於每月月底将发布一篇新文章，與普羅大眾分享大量关于珊瑚礁的有趣事实和见解。不仅如此，我們还将说明珊瑚面临的威胁，以及世界公民可以采取的日常行动，以助力更广泛的保护工作！请在<a href=\"https://www.instagram.com/p/DfG7izPhfu1/?utm_source=ig_web_copy_link&psln=MzRlODBiNWFlZA%3D%3D&srtk=MzRlODBiNWFlZA%3D%3D&wa_status_inline=true\">我们的Instagram</a>上点个关注，敬请期待我们發佈的文章！"
        },
        photos: [],
        instagram: null
    },
    {
        date: "Oct 31 2026",
        title: {
            english: "Corals: Helpful Above and Below<br>by Y12 Donald Poon",
            tradChinese: "Corals: Helpful Above and Below<br>作者：12年紀 Donald Poon",
            simpChinese: "Corals: Helpful Above and Below<br>作者：12年纪 Donald Poon"
        },
        text: {
            english: "",
            tradChinese: "",
            simpChinese: ""
        },
        photos: [],
        instagram: "<blockquote class=\"instagram-media\" data-instgrm-captioned data-instgrm-permalink=\"https://www.instagram.com/p/DfJ9uerNR0S/?utm_source=ig_embed&amp;utm_campaign=loading\" data-instgrm-version=\"14\" style=\" background:#FFF; border:0; border-radius:3px; box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); margin: 1px; max-width:540px; min-width:326px; padding:0; width:99.375%; width:-webkit-calc(100% - 2px); width:calc(100% - 2px);\"><div style=\"padding:16px;\"> <a href=\"https://www.instagram.com/p/DfJ9uerNR0S/?utm_source=ig_embed&amp;utm_campaign=loading\" style=\" background:#FFFFFF; line-height:0; padding:0 0; text-align:center; text-decoration:none; width:100%;\" target=\"_blank\"> <div style=\" display: flex; flex-direction: row; align-items: center;\"> <div style=\"background-color: #F4F4F4; border-radius: 50%; flex-grow: 0; height: 40px; margin-right: 14px; width: 40px;\"></div> <div style=\"display: flex; flex-direction: column; flex-grow: 1; justify-content: center;\"> <div style=\" background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; margin-bottom: 6px; width: 100px;\"></div> <div style=\" background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; width: 60px;\"></div></div></div><div style=\"padding: 19% 0;\"></div> <div style=\"display:block; height:50px; margin:0 auto 12px; width:50px;\"><svg width=\"50px\" height=\"50px\" viewBox=\"0 0 60 60\" version=\"1.1\" xmlns=\"https://www.w3.org/2000/svg\" xmlns:xlink=\"https://www.w3.org/1999/xlink\"><g stroke=\"none\" stroke-width=\"1\" fill=\"none\" fill-rule=\"evenodd\"><g transform=\"translate(-511.000000, -20.000000)\" fill=\"#000000\"><g><path d=\"M556.869,30.41 C554.814,30.41 553.148,32.076 553.148,34.131 C553.148,36.186 554.814,37.852 556.869,37.852 C558.924,37.852 560.59,36.186 560.59,34.131 C560.59,32.076 558.924,30.41 556.869,30.41 M541,60.657 C535.114,60.657 530.342,55.887 530.342,50 C530.342,44.114 535.114,39.342 541,39.342 C546.887,39.342 551.658,44.114 551.658,50 C551.658,55.887 546.887,60.657 541,60.657 M541,33.886 C532.1,33.886 524.886,41.1 524.886,50 C524.886,58.899 532.1,66.113 541,66.113 C549.9,66.113 557.115,58.899 557.115,50 C557.115,41.1 549.9,33.886 541,33.886 M565.378,62.101 C565.244,65.022 564.756,66.606 564.346,67.663 C563.803,69.06 563.154,70.057 562.106,71.106 C561.058,72.155 560.06,72.803 558.662,73.347 C557.607,73.757 556.021,74.244 553.102,74.378 C549.944,74.521 548.997,74.552 541,74.552 C533.003,74.552 532.056,74.521 528.898,74.378 C525.979,74.244 524.393,73.757 523.338,73.347 C521.94,72.803 520.942,72.155 519.894,71.106 C518.846,70.057 518.197,69.06 517.654,67.663 C517.244,66.606 516.755,65.022 516.623,62.101 C516.479,58.943 516.448,57.996 516.448,50 C516.448,42.003 516.479,41.056 516.623,37.899 C516.755,34.978 517.244,33.391 517.654,32.338 C518.197,30.938 518.846,29.942 519.894,28.894 C520.942,27.846 521.94,27.196 523.338,26.654 C524.393,26.244 525.979,25.756 528.898,25.623 C532.057,25.479 533.004,25.448 541,25.448 C548.997,25.448 549.943,25.479 553.102,25.623 C556.021,25.756 557.607,26.244 558.662,26.654 C560.06,27.196 561.058,27.846 562.106,28.894 C563.154,29.942 563.803,30.938 564.346,32.338 C564.756,33.391 565.244,34.978 565.378,37.899 C565.522,41.056 565.552,42.003 565.552,50 C565.552,57.996 565.522,58.943 565.378,62.101 M570.82,37.631 C570.674,34.438 570.167,32.258 569.425,30.349 C568.659,28.377 567.633,26.702 565.965,25.035 C564.297,23.368 562.623,22.342 560.652,21.575 C558.743,20.834 556.562,20.326 553.369,20.18 C550.169,20.033 549.148,20 541,20 C532.853,20 531.831,20.033 528.631,20.18 C525.438,20.326 523.257,20.834 521.349,21.575 C519.376,22.342 517.703,23.368 516.035,25.035 C514.368,26.702 513.342,28.377 512.574,30.349 C511.834,32.258 511.326,34.438 511.181,37.631 C511.035,40.831 511,41.851 511,50 C511,58.147 511.035,59.17 511.181,62.369 C511.326,65.562 511.834,67.743 512.574,69.651 C513.342,71.625 514.368,73.296 516.035,74.965 C517.703,76.634 519.376,77.658 521.349,78.425 C523.257,79.167 525.438,79.673 528.631,79.82 C531.831,79.965 532.853,80.001 541,80.001 C549.148,80.001 550.169,79.965 553.369,79.82 C556.562,79.673 558.743,79.167 560.652,78.425 C562.623,77.658 564.297,76.634 565.965,74.965 C567.633,73.296 568.659,71.625 569.425,69.651 C570.167,67.743 570.674,65.562 570.82,62.369 C570.966,59.17 571,58.147 571,50 C571,41.851 570.966,40.831 570.82,37.631\"></path></g></g></g></svg></div><div style=\"padding-top: 8px;\"> <div style=\" color:#3897f0; font-family:Arial,sans-serif; font-size:14px; font-style:normal; font-weight:550; line-height:18px;\">View this post on Instagram</div></div><div style=\"padding: 12.5% 0;\"></div> <div style=\"display: flex; flex-direction: row; margin-bottom: 14px; align-items: center;\"><div> <div style=\"background-color: #F4F4F4; border-radius: 50%; height: 12.5px; width: 12.5px; transform: translateX(0px) translateY(7px);\"></div> <div style=\"background-color: #F4F4F4; height: 12.5px; transform: rotate(-45deg) translateX(3px) translateY(1px); width: 12.5px; flex-grow: 0; margin-right: 14px; margin-left: 2px;\"></div> <div style=\"background-color: #F4F4F4; border-radius: 50%; height: 12.5px; width: 12.5px; transform: translateX(9px) translateY(-18px);\"></div></div><div style=\"margin-left: 8px;\"> <div style=\" background-color: #F4F4F4; border-radius: 50%; flex-grow: 0; height: 20px; width: 20px;\"></div> <div style=\" width: 0; height: 0; border-top: 2px solid transparent; border-left: 6px solid #f4f4f4; border-bottom: 2px solid transparent; transform: translateX(16px) translateY(-4px) rotate(30deg)\"></div></div><div style=\"margin-left: auto;\"> <div style=\" width: 0px; border-top: 8px solid #F4F4F4; border-right: 8px solid transparent; transform: translateY(16px);\"></div> <div style=\" background-color: #F4F4F4; flex-grow: 0; height: 12px; width: 16px; transform: translateY(-4px);\"></div> <div style=\" width: 0; height: 0; border-top: 8px solid #F4F4F4; border-left: 8px solid transparent; transform: translateY(-4px) translateX(8px);\"></div></div></div> <div style=\"display: flex; flex-direction: column; flex-grow: 1; justify-content: center; margin-bottom: 24px;\"> <div style=\" background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; margin-bottom: 6px; width: 224px;\"></div> <div style=\" background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; width: 144px;\"></div></div></a><p style=\" color:#c9c8cd; font-family:Arial,sans-serif; font-size:14px; line-height:17px; margin-bottom:0; margin-top:8px; overflow:hidden; padding:8px 0 7px; text-align:center; text-overflow:ellipsis; white-space:nowrap;\"><a href=\"https://www.instagram.com/p/DfJ9uerNR0S/?utm_source=ig_embed&amp;utm_campaign=loading\" style=\" color:#c9c8cd; font-family:Arial,sans-serif; font-size:14px; font-style:normal; font-weight:normal; line-height:17px; text-decoration:none;\" target=\"_blank\">A post shared by Corallium (@coralliumhk)</a></p></div></blockquote>"
    },
    {
        date: "Nov 30 2026",
        title: {
            english: "Underwater Real Estate:<br>Why its tenants are moving out<br>by Y12 Riya Bhatt",
            tradChinese: "Underwater Real Estate:<br>Why its tenants are moving out<br>作者：12年紀 Riya Bhatt",
            simpChinese: "Underwater Real Estate:<br>Why its tenants are moving out<br>作者：12年纪 Riya Bhatt"
        },
        text: {
            english: "",
            tradChinese: "",
            simpChinese: ""
        },
        photos: [],
        instagram: "<blockquote class=\"instagram-media\" data-instgrm-captioned data-instgrm-permalink=\"https://www.instagram.com/p/DgW6Vj8ON76/?utm_source=ig_embed&amp;utm_campaign=loading\" data-instgrm-version=\"14\" style=\" background:#FFF; border:0; border-radius:3px; box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); margin: 1px; max-width:540px; min-width:326px; padding:0; width:99.375%; width:-webkit-calc(100% - 2px); width:calc(100% - 2px);\"><div style=\"padding:16px;\"> <a href=\"https://www.instagram.com/p/DgW6Vj8ON76/?utm_source=ig_embed&amp;utm_campaign=loading\" style=\" background:#FFFFFF; line-height:0; padding:0 0; text-align:center; text-decoration:none; width:100%;\" target=\"_blank\"> <div style=\" display: flex; flex-direction: row; align-items: center;\"> <div style=\"background-color: #F4F4F4; border-radius: 50%; flex-grow: 0; height: 40px; margin-right: 14px; width: 40px;\"></div> <div style=\"display: flex; flex-direction: column; flex-grow: 1; justify-content: center;\"> <div style=\" background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; margin-bottom: 6px; width: 100px;\"></div> <div style=\" background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; width: 60px;\"></div></div></div><div style=\"padding: 19% 0;\"></div> <div style=\"display:block; height:50px; margin:0 auto 12px; width:50px;\"><svg width=\"50px\" height=\"50px\" viewBox=\"0 0 60 60\" version=\"1.1\" xmlns=\"https://www.w3.org/2000/svg\" xmlns:xlink=\"https://www.w3.org/1999/xlink\"><g stroke=\"none\" stroke-width=\"1\" fill=\"none\" fill-rule=\"evenodd\"><g transform=\"translate(-511.000000, -20.000000)\" fill=\"#000000\"><g><path d=\"M556.869,30.41 C554.814,30.41 553.148,32.076 553.148,34.131 C553.148,36.186 554.814,37.852 556.869,37.852 C558.924,37.852 560.59,36.186 560.59,34.131 C560.59,32.076 558.924,30.41 556.869,30.41 M541,60.657 C535.114,60.657 530.342,55.887 530.342,50 C530.342,44.114 535.114,39.342 541,39.342 C546.887,39.342 551.658,44.114 551.658,50 C551.658,55.887 546.887,60.657 541,60.657 M541,33.886 C532.1,33.886 524.886,41.1 524.886,50 C524.886,58.899 532.1,66.113 541,66.113 C549.9,66.113 557.115,58.899 557.115,50 C557.115,41.1 549.9,33.886 541,33.886 M565.378,62.101 C565.244,65.022 564.756,66.606 564.346,67.663 C563.803,69.06 563.154,70.057 562.106,71.106 C561.058,72.155 560.06,72.803 558.662,73.347 C557.607,73.757 556.021,74.244 553.102,74.378 C549.944,74.521 548.997,74.552 541,74.552 C533.003,74.552 532.056,74.521 528.898,74.378 C525.979,74.244 524.393,73.757 523.338,73.347 C521.94,72.803 520.942,72.155 519.894,71.106 C518.846,70.057 518.197,69.06 517.654,67.663 C517.244,66.606 516.755,65.022 516.623,62.101 C516.479,58.943 516.448,57.996 516.448,50 C516.448,42.003 516.479,41.056 516.623,37.899 C516.755,34.978 517.244,33.391 517.654,32.338 C518.197,30.938 518.846,29.942 519.894,28.894 C520.942,27.846 521.94,27.196 523.338,26.654 C524.393,26.244 525.979,25.756 528.898,25.623 C532.057,25.479 533.004,25.448 541,25.448 C548.997,25.448 549.943,25.479 553.102,25.623 C556.021,25.756 557.607,26.244 558.662,26.654 C560.06,27.196 561.058,27.846 562.106,28.894 C563.154,29.942 563.803,30.938 564.346,32.338 C564.756,33.391 565.244,34.978 565.378,37.899 C565.522,41.056 565.552,42.003 565.552,50 C565.552,57.996 565.522,58.943 565.378,62.101 M570.82,37.631 C570.674,34.438 570.167,32.258 569.425,30.349 C568.659,28.377 567.633,26.702 565.965,25.035 C564.297,23.368 562.623,22.342 560.652,21.575 C558.743,20.834 556.562,20.326 553.369,20.18 C550.169,20.033 549.148,20 541,20 C532.853,20 531.831,20.033 528.631,20.18 C525.438,20.326 523.257,20.834 521.349,21.575 C519.376,22.342 517.703,23.368 516.035,25.035 C514.368,26.702 513.342,28.377 512.574,30.349 C511.834,32.258 511.326,34.438 511.181,37.631 C511.035,40.831 511,41.851 511,50 C511,58.147 511.035,59.17 511.181,62.369 C511.326,65.562 511.834,67.743 512.574,69.651 C513.342,71.625 514.368,73.296 516.035,74.965 C517.703,76.634 519.376,77.658 521.349,78.425 C523.257,79.167 525.438,79.673 528.631,79.82 C531.831,79.965 532.853,80.001 541,80.001 C549.148,80.001 550.169,79.965 553.369,79.82 C556.562,79.673 558.743,79.167 560.652,78.425 C562.623,77.658 564.297,76.634 565.965,74.965 C567.633,73.296 568.659,71.625 569.425,69.651 C570.167,67.743 570.674,65.562 570.82,62.369 C570.966,59.17 571,58.147 571,50 C571,41.851 570.966,40.831 570.82,37.631\"></path></g></g></g></svg></div><div style=\"padding-top: 8px;\"> <div style=\" color:#3897f0; font-family:Arial,sans-serif; font-size:14px; font-style:normal; font-weight:550; line-height:18px;\">View this post on Instagram</div></div><div style=\"padding: 12.5% 0;\"></div> <div style=\"display: flex; flex-direction: row; margin-bottom: 14px; align-items: center;\"><div> <div style=\"background-color: #F4F4F4; border-radius: 50%; height: 12.5px; width: 12.5px; transform: translateX(0px) translateY(7px);\"></div> <div style=\"background-color: #F4F4F4; height: 12.5px; transform: rotate(-45deg) translateX(3px) translateY(1px); width: 12.5px; flex-grow: 0; margin-right: 14px; margin-left: 2px;\"></div> <div style=\"background-color: #F4F4F4; border-radius: 50%; height: 12.5px; width: 12.5px; transform: translateX(9px) translateY(-18px);\"></div></div><div style=\"margin-left: 8px;\"> <div style=\" background-color: #F4F4F4; border-radius: 50%; flex-grow: 0; height: 20px; width: 20px;\"></div> <div style=\" width: 0; height: 0; border-top: 2px solid transparent; border-left: 6px solid #f4f4f4; border-bottom: 2px solid transparent; transform: translateX(16px) translateY(-4px) rotate(30deg)\"></div></div><div style=\"margin-left: auto;\"> <div style=\" width: 0px; border-top: 8px solid #F4F4F4; border-right: 8px solid transparent; transform: translateY(16px);\"></div> <div style=\" background-color: #F4F4F4; flex-grow: 0; height: 12px; width: 16px; transform: translateY(-4px);\"></div> <div style=\" width: 0; height: 0; border-top: 8px solid #F4F4F4; border-left: 8px solid transparent; transform: translateY(-4px) translateX(8px);\"></div></div></div> <div style=\"display: flex; flex-direction: column; flex-grow: 1; justify-content: center; margin-bottom: 24px;\"> <div style=\" background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; margin-bottom: 6px; width: 224px;\"></div> <div style=\" background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; width: 144px;\"></div></div></a><p style=\" color:#c9c8cd; font-family:Arial,sans-serif; font-size:14px; line-height:17px; margin-bottom:0; margin-top:8px; overflow:hidden; padding:8px 0 7px; text-align:center; text-overflow:ellipsis; white-space:nowrap;\"><a href=\"https://www.instagram.com/p/DgW6Vj8ON76/?utm_source=ig_embed&amp;utm_campaign=loading\" style=\" color:#c9c8cd; font-family:Arial,sans-serif; font-size:14px; font-style:normal; font-weight:normal; line-height:17px; text-decoration:none;\" target=\"_blank\">A post shared by Corallium (@coralliumhk)</a></p></div></blockquote>"
    },

    {
        date: "Dec 17 2026",
        title: {
            english: "Open Day",
            tradChinese: "開放日",
            simpChinese: "开放日"
        },
        text: {
            english: "On December 12th, we hosted our Open Day! During the event, we held activities in the Secondary campus, providing hot chocolate for visitors and handing stickers, while educating and promoting awareness of marine ecosystems. The event concluded successfully, and we ammassed a significant amount of followers to our instagram account. We would like to thank everyone who attended and supported our event, and we look forward to hosting more events in the future!",
            tradChinese: "12月12日，我们举办了“开放日”活动！活动期间，我们在中学部校区开展了一系列互动环节，为到访者准备了热巧克力并分发了贴纸，同时普及了有关海洋生态系统的知识，提升了大家的环保意识。此次活动圆满落幕，我们的Instagram账号也收获了大量新关注者。衷心感谢每一位参与并支持本次活动的朋友，我们期待在未来举办更多精彩活动！",
            simpChinese: "12 月 12 日，我們舉辦了「開放日」活動！當天，我們在中學部校區規劃了一系列活動，不僅為訪客準備了熱巧克力、發送貼紙，還藉此推廣海洋生態系統的相關知識與保育意識。活動圓滿落幕，我們的 Instagram 帳號也成功吸引了許多新追蹤者。感謝所有參與並支持本次活動的朋友，期待未來能舉辦更多精彩活動！"
        },
        photos: ["media/newsPage/26:27openday1.jpg","media/newsPage/26:27openday2.jpg"],
        instagram: null
    }



    // {
    //     date: "Aug 18 2026",
    //     title: {
    //         english: "Second news event",
    //         tradChinese: "第二個項目",
    //         simpChinese: "第二个项目"
    //     },
    //     text: {
    //         english: "SAJDJKA PLACEHOLDER HELLO",
    //         tradChinese: "SJBKABKJ PLACEHOLDER HELLO",
    //         simpChinese: "83927483 PLACEHOLDER HELLO"
    //     },
    //     photos: [],
    //     instagram: null
    // },
]