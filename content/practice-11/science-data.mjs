export const hemoglobinIntroduction = 'A scientist studying hemoglobin investigated the impact of temperature and carbon dioxide (CO₂) concentrations on oxygen (O₂) binding. The scientist observed the binding of oxygen to hemoglobin molecules as the pressure of oxygen was increased. Temperature and CO₂ were varied to identify their impact on oxygen binding.';
export const hemoglobinConditions = 'Figure 1 displays the impact of changes in temperature on oxygen binding, measured as the percent of hemoglobin saturated with oxygen. Figure 2 displays the impact of varying carbon dioxide pressure on oxygen binding. Under the normal conditions described in the passage, core body temperature is 37°C, carbon dioxide pressure is 40 mmHg, and oxygen pressure is 100 mmHg.';

export const seismicIntroduction = 'The magnitude of seismic energy released from an earthquake is often described using the logarithmic and unit-less Richter scale. Seismic energy travels through the Earth via waves such as L-waves, S-waves, and P-waves. Earthquakes with a Richter scale magnitude of 5.0 or greater can typically be detected throughout the world. Figure 1 depicts the layers of the Earth and typical travel patterns of seismic waves. Table 1 lists characteristics of those seismic waves. Figure 2 shows the number of earthquakes (by magnitude) detected at a particular seismic monitoring station in the past 30 years, as well as the percentage probability of future earthquakes (by magnitude) in the same region in the next 30 years.';

// Values are visual estimates from the supplied curves. Each pair is [oxygen pressure, saturation].
export const temperatureCurves = [
 {label:'30°C', color:'#714287', points:[[0,0],[8,1],[15,5],[22.5,13],[30,23],[37.5,35],[45,48],[52.5,60],[60,71],[67.5,81],[75,90],[82.5,95],[90,98],[96,100]]},
 {label:'37°C', color:'#146b68', dash:'10 4', points:[[0,0],[8,1],[15,4],[22.5,11],[30,19],[37.5,29],[45,39],[52.5,49],[60,59],[67.5,69],[75,77],[82.5,83],[90,86],[97.5,89],[105,91]]},
 {label:'42°C', color:'#a04b39', dash:'3 4', points:[[0,0],[8,1],[15,4],[22.5,10],[30,17],[37.5,25],[45,33],[52.5,41],[60,50],[67.5,58],[75,65],[82.5,70],[90,74],[97.5,76],[105,78]]},
];

export const carbonDioxideCurves = [
 {label:'CO₂ pressure = 20 mmHg', color:'#714287', points:[[0,0],[7.5,17],[15,34],[22.5,47],[30,57],[37.5,65],[45,70],[52.5,75],[60,79],[67.5,83],[75,88],[82.5,92],[90,95],[97.5,98],[105,100]]},
 {label:'CO₂ pressure = 40 mmHg', color:'#146b68', dash:'10 4', points:[[0,0],[7.5,1],[15,5],[22.5,12],[30,21],[37.5,32],[45,42],[52.5,53],[60,64],[67.5,74],[75,81],[82.5,88],[90,94],[97.5,98],[105,100]]},
 {label:'CO₂ pressure = 90 mmHg', color:'#a04b39', dash:'3 4', points:[[0,0],[65,0],[70,2],[75,4],[80,6],[85,10],[90,19],[95,37],[100,60],[105,87]]},
];

export const waveRows = [
 {id:'l', label:'L-wave', depth:'0–10', velocity:'2.0–4.5'},
 {id:'s', label:'S-wave', depth:'0–2921', velocity:'3.0–4.0'},
 {id:'p', label:'P-wave', depth:'0–5180', velocity:'5.0–7.0'},
];

export const earthquakeRows = [
 [5.0, 60242, 100],
 [5.5, 31860, 98],
 [6.0, 10080, 88],
 [6.5, 3120, 70],
 [7.0, 512, 49],
 [7.5, 152, 32],
 [8.0, 44, 20],
];
