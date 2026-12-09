// チーム別勝利数（ダミーデータ）
const teams = [

    {
        team:"イーグルス",
        win:18
    },

    {
        team:"シャークス",
        win:24
    },

    {
        team:"タイガース",
        win:15
    },

    {
        team:"フェニックス",
        win:28
    },

    {
        team:"ライオンズ",
        win:21
    },

    {
        team:"ドラゴンズ",
        win:19
    }

];

$(window).ready(function(){

    const labels=[];

    const wins=[];

    // データを取り出す
    teams.forEach(function(item){

        labels.push(item.team);

        wins.push(item.win);

    });

    // グラフ作成
    new Chart($("#sportsChart"),{

        type:"bar",

        data:{

            labels:labels,

            datasets:[{

                label:"勝利数",

                data:wins,

                backgroundColor:[
                    "#4e79a7",
                    "#f28e2b",
                    "#e15759",
                    "#76b7b2",
                    "#59a14f",
                    "#edc948"
                ],

                borderColor:"#333",

                borderWidth:1

            }]

        },

        options:{

            responsive:true,

            plugins:{

                title:{

                    display:true,

                    text:"チーム別勝利数"

                },

                legend:{

                    display:true

                }

            },

            scales:{

                y:{

                    beginAtZero:true,

                    title:{

                        display:true,

                        text:"勝利数（勝）"

                    }

                },

                x:{

                    title:{

                        display:true,

                        text:"チーム名"

                    }

                }

            }

        }

    });

});