window.addEventListener('scroll', function() {
  var navbar = document.querySelector('header')
  var signUp = document.getElementById('sign_up_header')
  var backTop = document.querySelector('.back_top')
  if(signUp){
    navbar.style.background = "black"
  }
  else if (window.scrollY >= 90) {
    navbar.style.background = "black"
  } else {
    navbar.style.background = "linear-gradient(to bottom, black, transparent)"
  }

  if(backTop){
    if(window.scrollY >= 550){
      backTop.style.display = 'block'
    }
    else{
      backTop.style.display = 'none'
    }
  }
});

function backTop(){
  window.scrollTo(0,0);
}

function changeJumboR(val){
  var ShangChi = document.getElementById("ShangChi");
  var Avatar = document.getElementById("Avatar");
  var MortalKombat = document.getElementById("MortalKombat");
  var DemonSlayer = document.getElementById("DemonSlayer");
  var JohnWick = document.getElementById("JohnWick");

  var ShangChiDet = document.getElementById("ShangChiDetail");
  var AvatarDet = document.getElementById("AvatarDetail");
  var MortalKombatDet = document.getElementById("MortalKombatDetail")
  var DemonSlayerDet = document.getElementById("DemonSlayerDetail")
  var JohnWickDet = document.getElementById("JohnWickDetail")

  if(val == 'ShangChi'){
    ShangChi.style.display = "none"
    Avatar.style.display = "block"
    ShangChiDet.style.display = "none"
    AvatarDet.style.display = "flex"
  }
  if(val == 'Avatar'){
    Avatar.style.display = "none"
    MortalKombat.style.display = "block"
    AvatarDet.style.display = "none"
    MortalKombatDet.style.display = "flex"
  }
  if(val == "MortalKombat"){
    MortalKombat.style.display = "none"
    DemonSlayer.style.display = "block"
    MortalKombatDet.style.display = "none"
    DemonSlayerDet.style.display = "flex"
  }
  if(val == "DemonSlayer"){
    DemonSlayer.style.display = "none"
    JohnWick.style.display = "block"
    DemonSlayerDet.style.display = "none"
    JohnWickDet.style.display = "flex"
  }
  if(val == "JohnWick"){
    JohnWick.style.display = "none"
    ShangChi.style.display = "block"
    JohnWickDet.style.display = "none"
    ShangChiDet.style.display = "flex"
  }
}

function changeJumboL(val){
  var ShangChi = document.getElementById("ShangChi");
  var Avatar = document.getElementById("Avatar");
  var MortalKombat = document.getElementById("MortalKombat");
  var DemonSlayer = document.getElementById("DemonSlayer");
  var JohnWick = document.getElementById("JohnWick");

  var ShangChiDet = document.getElementById("ShangChiDetail");
  var AvatarDet = document.getElementById("AvatarDetail");
  var MortalKombatDet = document.getElementById("MortalKombatDetail")
  var DemonSlayerDet = document.getElementById("DemonSlayerDetail")
  var JohnWickDet = document.getElementById("JohnWickDetail")


  if(val == 'Avatar'){
    ShangChi.style.display = "block"
    Avatar.style.display = "none"
    ShangChiDet.style.display = "flex"
    AvatarDet.style.display = "none"
  }
  if(val == 'MortalKombat'){
    Avatar.style.display = "block"
    MortalKombat.style.display = "none"
    AvatarDet.style.display = "flex"
    MortalKombatDet.style.display = "none"
  }
  if(val == "DemonSlayer"){
    MortalKombat.style.display = "block"
    DemonSlayer.style.display = "none"
    MortalKombatDet.style.display = "flex"
    DemonSlayerDet.style.display = "none"
  }
  if(val == "ShangChi"){
    JohnWick.style.display = "block"
    ShangChi.style.display = "none"
    JohnWickDet.style.display = "flex"
    ShangChiDet.style.display = "none"
  }
  if(val == "JohnWick"){
    DemonSlayer.style.display = "block"
    JohnWick.style.display = "none"
    DemonSlayerDet.style.display = "flex"
    JohnWickDet.style.display = "none"
  }
}

function showPopularDetail(val){
  window.scrollTo(0, 600);
}

function changeCategory(val){
  var All = document.getElementById('All')
  var Action = document.getElementById('Action')
  var Kids = document.getElementById('Kids')
  var Fantasy = document.getElementById('Fantasy')
  var Anime = document.getElementById('Anime')
  var AllCat = Array.from(document.getElementsByClassName('movie_cat_part'))

  AllCat.forEach(element => {
    element.style.border = 'none'
  });

  var AllCard = Array.from(document.getElementsByClassName('movie_content_card'))
  var ActionCard = Array.from(document.getElementsByClassName('movie_content_card_action'))
  var KidsCard = Array.from(document.getElementsByClassName('movie_content_card_kids'))
  var FantasyCard = Array.from(document.getElementsByClassName('movie_content_card_fantasy'))
  var AnimeCard = Array.from(document.getElementsByClassName('movie_content_card_anime'))

  AllCard.forEach(element => {
    element.style.display = 'none'
  });

  if(val == 'Action'){
    Action.style.borderBottom = '3px solid #66FCF1'
    ActionCard.forEach(element => {
      element.style.display = 'flex'
    });
  }
  else if(val == 'All'){
    All.style.borderBottom = '3px solid #66FCF1'
    AllCard.forEach(element => {
      element.style.display = 'flex'
    });
  }
  else if(val == 'Kids'){
    Kids.style.borderBottom = '3px solid #66FCF1'
    KidsCard.forEach(element => {
      element.style.display = 'flex'
    });
  }
  else if(val == 'Fantasy'){
    Fantasy.style.borderBottom = '3px solid #66FCF1'
    FantasyCard.forEach(element => {
      element.style.display = 'flex'
    });
  }
  else if(val == 'Anime'){
    Anime.style.borderBottom = '3px solid #66FCF1'
    AnimeCard.forEach(element => {
      element.style.display = 'flex'
    });
  }

}

function validateEmpty(val){
  var check = document.getElementById(val)
  var checkValue = check.value
  var warning = val+'_warning'
  if(checkValue.length == 0){
    document.getElementById(warning).innerHTML = '&#9888; '+ check.name +' cannot be empty'
    check.style.borderColor = 'red'
  }
  else{
    check.style.borderColor = 'white'
    document.getElementById(warning).innerHTML = ''
  }
}

function validateSignUp() {
  var flag = true;
  var checkbox = document.getElementById('checkbox');

  if(!checkbox.checked) {
    document.getElementById('checkbox_warning').innerHTML = '&#9888; Please agree to our terms and condition'
    flag = false;
  }
  else{
    document.getElementById('checkbox_warning').innerHTML = ''
  }

  var input = Array.from(document.querySelectorAll('input'))

  input.forEach(element => {
    if(element.name != 'tnc'){
      if(element.value.length == 0){
        document.getElementById(element.id+'_warning').innerHTML = '&#9888; '+ element.name +' cannot be empty'
        var check = document.getElementById(element.id)
        check.style.borderColor = 'red'
        flag = false;
      }
      else{
        document.getElementById(element.id+'_warning').innerHTML = ''
        var check = document.getElementById(element.id)
        check.style.borderColor = 'white'
      }
    }
  });

  var select = document.getElementById('gender')
  if(select.value.length == 0){
    document.getElementById('gender_warning').innerHTML = '&#9888; '+ select.name +' cannot be empty'
    select.style.borderColor = 'red'
    flag = false;
  }
  else{
    select.style.borderColor = 'white'
    document.getElementById('gender_warning').innerHTML = ''
  }

  var confirmPass = document.getElementById('confirmpassword')
  var Pass = document.getElementById('password')
  if(confirmPass.value != 0 && Pass.value != 0){
    if(confirmPass.value != Pass.value){
      confirmPass.style.borderColor = 'red'
      document.getElementById('confirmpassword_warning').innerHTML = '&#9888; Password must be the same'
      flag = false;
    }
    else{
      confirmPass.style.borderColor = 'white'
      document.getElementById('confirmpassword_warning').innerHTML = ''
    }
  }

  var email = document.getElementById('email')
  if(!email.value.includes('@') && !email.value.includes('.com')){
    document.getElementById('email_warning').innerHTML = '&#9888; Email must be valid'
    email.style.borderColor = 'red'
    flag = false;
  }
  else{
    document.getElementById('email_warning').innerHTML = ''
    email.style.borderColor = 'white'
  }

  return flag;
}