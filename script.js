function count(){
	var lyrics="";
	for(i=99;i>=1;i--){
		var num2=i-1;
		lyrics+=i +" bottles of beer on the wall "+ i+ " Bottles of beer <br>";
		lyrics+= "Take one down and pass it around," + num2 +"bottles of beer on the wall <br>";
	}
	document.getElementById("lyrics").innerHTML=lyrics;
}
