// script.js

lucide.createIcons();

// Navigation
function showSection(sectionId){

  const sections =
    document.querySelectorAll('.content-section');

  sections.forEach(section=>{
    section.classList.add('hidden');
  });

  document
    .getElementById(sectionId)
    .classList.remove('hidden');
}

// Report
function toggleReport(){

  document
    .getElementById('reportBox')
    .classList.remove('hidden');
}

function closeReport(){

  document
    .getElementById('reportBox')
    .classList.add('hidden');
}

// Main Growth Chart
const ctx =
  document.getElementById('growthChart');

new Chart(ctx,{

  type:'bar',

  data:{
    labels:[
      '2015','2016','2017','2018',
      '2019','2020','2021','2022',
      '2023','2024','2025','2026'
    ],

    datasets:[{
      label:'Review Growth',

      data:[
        8000,12000,18000,25000,
        32000,40000,55000,70000,
        85000,98000,115000,135000
      ],

      backgroundColor:[
        '#7c3aed','#4f46e5','#2563eb',
        '#06b6d4','#14b8a6','#22c55e',
        '#84cc16','#facc15','#f59e0b',
        '#f97316','#ef4444','#ec4899'
      ],

      borderRadius:8
    }]
  },

  options:{
    responsive:true,

    plugins:{
      legend:{
        labels:{
          color:'white'
        }
      }
    },

    scales:{
      x:{
        ticks:{
          color:'white'
        },

        grid:{
          color:'rgba(255,255,255,0.05)'
        }
      },

      y:{
        ticks:{
          color:'white'
        },

        grid:{
          color:'rgba(255,255,255,0.05)'
        }
      }
    }
  }
});

// Analytics Chart
const analyticsCanvas =
  document.getElementById('analyticsChart');

if(analyticsCanvas){

  new Chart(analyticsCanvas,{

    type:'line',

    data:{
      labels:[
        '2015','2016','2017','2018',
        '2019','2020','2021','2022',
        '2023','2024','2025','2026'
      ],

      datasets:[{

        label:'Positive Reviews',

        data:[
          10,15,22,30,40,52,
          68,80,96,115,130,150
        ],

        borderColor:'#22c55e',
        backgroundColor:'rgba(34,197,94,0.15)',

        fill:true,
        tension:0.4,
        pointRadius:5
      }]
    },

    options:{
      responsive:true,

      plugins:{
        legend:{
          labels:{
            color:'white'
          }
        }
      },

      scales:{
        x:{
          ticks:{
            color:'white'
          },

          grid:{
            color:'rgba(255,255,255,0.05)'
          }
        },

        y:{
          ticks:{
            color:'white'
          },

          grid:{
            color:'rgba(255,255,255,0.05)'
          }
        }
      }
    }
  });
}