export const oceanIntroduction = 'The oceans of Earth are exposed to various climates and consequently have different physical properties. Deep oceans can be divided into zones based on temperature gradient and penetration of sunlight. Figure 1 shows the zones of a typical deep-water ocean, the depth of the zone boundaries in meters (m), and the overall pressure at those depths in kilopascals (kPa). Figure 2 shows the water temperature in degrees Celsius (°C) in warmer tropical oceans and cooler temperate oceans at varying depths. Sound waves are used to measure water temperature at depth, and readings from two different ocean regions are recorded in Table 1.';

export const oceanReadings = [
 [101, 0, 24, 21],
 [200, 9.8, 22, 20],
 [300, 19.8, 14, 11],
 [400, 29.7, 11, 9],
 [500, 39.7, 10, 8],
 [600, 49.6, 9, 8],
 [700, 59.6, 7, 6],
 [800, 69.5, 5, 3],
 [900, 79.5, 4, 2],
];

export const antibioticIntroduction = 'Although many forms of bacteria are helpful for human health, they can also cause illness and even death from severe infections. Antibiotics are a class of medicines used to combat bacterial infections. Bacteriostatic activity inhibits bacteria cell division and bactericidal activity kills bacterial cells. Both actions eliminate populations of bacteria over time. Several classes of bacteriostatic and bactericidal antibiotics are described in Table 1.';

export const antibioticExperiment = 'The effectiveness of several antibiotics against a bacterium known to cause common skin infections was tested. Drugs were introduced to the bacterial culture by themselves or in combination with sulfamethoxazole (forming SMX compounds). The effectiveness of these antibiotics at eliminating the responsible bacterium is shown in Figure 1.';

export const antibioticClasses = [
 ['β-lactams', 'ampicillin', 'some gram-positive and gram-negative bacteria', 'disrupt cell wall synthesis; bactericidal', 'respiratory and skin infections'],
 ['Tetracyclines', 'doxycycline', 'atypical gram-indeterminate bacteria', 'disrupt bacterial mRNA synthesis; mostly bacteriostatic', 'respiratory and genitourinary infections'],
 ['Macrolides', 'azithromycin', 'gram-positive and atypical bacteria', 'disrupt bacterial protein synthesis; mostly bacteriostatic', 'atypical and respiratory infections'],
 ['Aminoglycosides', 'gentamicin, streptomycin', 'gram-negative bacteria', 'disrupt bacterial protein synthesis; bactericidal', 'severe systemic infections'],
 ['Quinolones', 'ofloxacin, gatifloxacin', 'broad spectrum of bacteria', 'disrupt bacterial DNA replication; bactericidal', 'respiratory, genitourinary, and gastrointestinal infections'],
 ['Antifolates', 'sulfamethoxazole, trimethoprim', 'some gram-positive and gram-negative bacteria', 'disrupt bacterial DNA and RNA synthesis; mostly bacteriostatic', 'genitourinary and skin infections'],
];

// Approximate endpoints traced from the printed lines, in minutes and percent eliminated.
export const treatmentLines = [
 ['penicillin 250 mg', '1 9', 120, 6],
 ['doxycycline 100 mg', undefined, 120, 10],
 ['SMX/doxycycline 200/100 mg', '3 4', 120, 15],
 ['azithromycin 250 mg', '10 5', 120, 22],
 ['sulfamethoxazole 400 mg', '1 12', 120, 44],
 ['SMX/azithromycin 200/250 mg', '4 3', 120, 60],
 ['sulfamethoxazole 800 mg', '15 5 2 5', 120, 80],
 ['SMX/trimethoprim 800/160 mg', '15 5 4 5', 80, 80],
];
