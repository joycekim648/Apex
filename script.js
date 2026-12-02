
(function(){
  var NUMBER = "254112037489";
  document.getElementById("yr").textContent = new Date().getFullYear();
  document.getElementById("book").addEventListener("submit", function(e){
    e.preventDefault();
    var name = document.getElementById("name").value.trim();
    var pickup = document.getElementById("pickup").value.trim();
    var dest = document.getElementById("dest").value.trim();
    var service = document.getElementById("service").value;
    var when = document.getElementById("when").value;
    var err = document.getElementById("err");
    if(!name || !pickup || !dest){
      err.textContent = "Please add your name, pickup location and destination.";
      return;
    }
    err.textContent = "";
    var msg = "Hi Apex Rides, I’d like to book a ride.\n" +
      "Name: " + name + "\n" +
      "Service: " + service + "\n" +
      "Pickup: " + pickup + "\n" +
      "Destination: " + dest +
      (when ? "\nTime: " + when.replace("T"," ") : "");
    var url = "https://wa.me/" + NUMBER + "?text=" + encodeURIComponent(msg);
    var w = window.open(url, "_blank", "noopener");
    if(!w){ window.location.href = url; }
  });
})();
