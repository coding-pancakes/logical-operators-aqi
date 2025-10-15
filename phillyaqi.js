let philadelphiaAqi = 21

if (philadelphiaAqi >= 0 && bensalemAqi <= 50) {
  console.log("Good");
}
else if (philadelphiaAqi >= 51 && bensalemAqi <= 100) {
  console.log("Moderate");
}
else if (philadelphiaAqi >= 101 && bensalemAqi <= 150) {
  console.log("Unhealthy (Sensitive Groups)");
}
else if (philadelphiaAqi >= 151 && bensalemAqi <= 200) {
  console.log("Unhealthy");
}
else if (philadelphiaAqi >= 201 && bensalemAqi <= 300) {
  console.log("Very Unhealthy");
}
else {
  console.log("Hazardous")
}