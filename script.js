console.log("Wassup!");

// contain span element into variable
const dateElement = document.getElementById("date");

console.log(dateElement);

//  generate current date
let currentDate = new Date();
console.log(currentDate);

dateElement.innerHTML = currentDate.toLocaleDateString("en-us", {year: "numeric", month: "long", day: "numeric"});

// Twitter Trend API
const url = 'https://twitter-trends5.p.rapidapi.com/twitter/request.php';
const options = {
	method: 'POST',
	headers: {
		'x-rapidapi-key': 'b9965eb876msh330e7d7e7e394cfp1c6762jsnfaa96723eb3c',
		'x-rapidapi-host': 'twitter-trends5.p.rapidapi.com',
		'Content-Type': 'application/x-www-form-urlencoded'
	},
	body: new URLSearchParams({woeid: "23424934"})
};

// fetch method to send request to an API
fetch(url, options)
    .then(res => res.json().then(
        result => {
            console.log(result.trends);

            // loop to get 10 trending topics from api results
            let trendingTopics = [];
            for(let i=0; i<10; i++) {
                trendingTopics.push(result.trends[i]);
            }


            let topics = trendingTopics.map(topic => {return topic.name});
            console.log(topics);

            let volumes = trendingTopics.map(topic => {return topic.volume});
            console.log(volumes);

            const myChart = document.getElementById("myChart");
            console.log(myChart);

            let barChart = new Chart(myChart, {
                type: 'bar',
                data: {
                    labels: topics,
                    datasets: [{
                    label: '# of tweets/xeets',
                    data: volumes,
                    borderWidth: 2,
                    backgroundColor: [
                        'rgba(255, 99, 132, 0.2)',
                        'rgba(255, 159, 64, 0.2)',
                        'rgba(255, 205, 86, 0.2)',
                        'rgba(75, 192, 192, 0.2)',
                        'rgba(54, 162, 235, 0.2)',
                        'rgba(153, 102, 255, 0.2)',
                        'rgba(201, 203, 207, 0.2)'
                    ],
                    borderColor: [
                        'rgb(255, 99, 132)',
                        'rgb(255, 159, 64)',
                        'rgb(255, 205, 86)',
                        'rgb(75, 192, 192)',
                        'rgb(54, 162, 235)',
                        'rgb(153, 102, 255)',
                        'rgb(201, 203, 207)'
                    ],
                    hoverBackgroundColor: [
                        'rgb(255, 99, 132)',
                        'rgb(255, 159, 64)',
                        'rgb(255, 205, 86)',
                        'rgb(75, 192, 192)',
                        'rgb(54, 162, 235)',
                        'rgb(153, 102, 255)',
                        'rgb(201, 203, 207)'
                    ]
                    }]
                },
                options: {
                    indexAxis: 'y',
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }
));

// let myPost = {
//     name:"WILLACE THE DAY",
//     query:"WILLACE+THE+DAY",
//     url:"x.com/search?q=%22WILLACE+THE+DAY%22",
//     volume:18799
// }

// console.log(myPost.name);

// let graphData = [
//     {
//         name:"WILLACE THE DAY",
//         query:"WILLACE+THE+DAY",
//         url:"x.com/search?q=%22WILLACE+THE+DAY%22",
//         volume:18799
//     },
//     {
//         name:"MIKBRENT BREKALIMIT",
//         query:"MIKBRENT+BREKALIMIT",
//         url:"search?q=%22MIKBRENT+BREKALIMIT%22",
//         volume:1000
//     },
//     {
//         name:"mika debut single",
//         query:"mika+debut+single",
//         url:"search?q=%22mika+debut+single%22",
//         volume:1000
//     }
// ];

// console.log(graphData[1].name);

// topics list contains names o graphicData
// let topics = [];
// for(let i=0; i<graphData.length; i++) {
//     topics[i] = graphData[i].name;
// }

// more efficient way:
