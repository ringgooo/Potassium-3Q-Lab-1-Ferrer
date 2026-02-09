
const c = 2.9978 * (10**8);

function calculateRelativisticKineticEnergy() {
    let m = Number(document.getElementById("mass").value);
    let v = Number(document.getElementById("velocity").value);
    let bottom = (1-(v**2)/(c**2));
    let upper = 1 / bottom;
    let value = Math.sqrt(upper);

    let KE = (m*(c**2)) / value;

    document.getElementById("result").innerText = `The Relativistic Kinetic Energy is ${KE}`;

} 