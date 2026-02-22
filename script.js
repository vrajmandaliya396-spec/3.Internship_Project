
// DOM Elements
var user_master_container = document.querySelector(".user_master_container");
var sap_container = document.querySelector(".sap-container");
var device_container = document.querySelector(".device-container");

var user_master = document.querySelector(".user_master");
var sap_master = document.querySelector(".sap_master");
var device_approval = document.querySelector(".device_approval");


var plant_container = document.querySelector(".plant-container");
var plant_master = document.querySelector(".plant_master");

var user_project_association = document.querySelector(".user-project-association");
var user_project_menu = document.querySelector(".user_project_menu");

var device_project = document.querySelector(".device-project");
var device_project_menu = document.querySelector(".device_project_menu");

var profile_details = document.querySelector(".profile-details");
var profile_details_menu = document.querySelector(".profile_details_menu");

var user_menu_details = document.querySelector(".user-menu-details");
var user_menu_details_menu = document.querySelector(".user_menu_details_menu");



// var toggle_btn = document.querySelector(".toggle-btn");

// var login_btn = document.querySelector(".login-btn");



// Initial State
user_master_container.style.display = "none";
sap_container.style.display = "none";
device_container.style.display = "none";
plant_container.style.display = "none";
user_project_association.style.display = "none";
device_project.style.display = "none" ;
profile_details.style.display = "none";
user_menu_details.style.display = "none";



// login_btn.addEventListener("click", function (e) {
//     alert("please enter valid credentials");
// });


// User Master Click
user_master.addEventListener("click", function () {
    user_master_container.style.display = "block";
    sap_container.style.display = "none";
    device_container.style.display = "none";
    plant_container.style.display = "none"; 
    user_project_association.style.display = "none";
    device_project.style.display = "none" ;
    profile_details.style.display = "none";
    user_menu_details.style.display = "none";
});

// SAP Master Click
sap_master.addEventListener("click", function () {
    sap_container.style.display = "block";
    user_master_container.style.display = "none";
    device_container.style.display = "none";
    plant_container.style.display = "none";
    user_project_association.style.display = "none";
    device_project.style.display = "none" ;
    profile_details.style.display = "none";
    user_menu_details.style.display = "none";
});

// Device Approval Click
device_approval.addEventListener("click", function () {
    device_container.style.display = "block";
    user_master_container.style.display = "none";
    sap_container.style.display = "none";
    plant_container.style.display = "none"; 
    user_project_association.style.display = "none";
    device_project.style.display = "none" ;
    profile_details.style.display = "none";
    user_menu_details.style.display = "none";
});

plant_master.addEventListener("click", function () {    
    plant_container.style.display = "block";
    device_container.style.display = "none";
    user_master_container.style.display = "none";
    sap_container.style.display = "none";
    user_project_association.style.display = "none";
    device_project.style.display = "none" ;
    profile_details.style.display = "none";  
    user_menu_details.style.display = "none";   
});

    user_project_menu.addEventListener("click", function () {    
    user_project_association.style.display = "block";
    device_container.style.display = "none";
    user_master_container.style.display = "none";
    plant_container.style.display = "none"; 
    sap_container.style.display = "none";
    device_project.style.display = "none" ;
    profile_details.style.display = "none";
    user_menu_details.style.display = "none";

});

device_project_menu.addEventListener("click", function () {    
        device_project.style.display = "block";
        device_container.style.display = "none";
        user_master_container.style.display = "none";
        plant_container.style.display = "none"; 
        sap_container.style.display = "none";
        user_project_association.style.display = "none";
        profile_details.style.display = "none";
        user_menu_details.style.display = "none";
});
profile_details_menu.addEventListener("click", function () {
        profile_details.style.display = "block";    
        device_project.style.display = "none";
        device_container.style.display = "none";
        user_master_container.style.display = "none";
        plant_container.style.display = "none"; 
        sap_container.style.display = "none";
        user_project_association.style.display = "none";
        user_menu_details.style.display = "none";
        
});

user_menu_details_menu.addEventListener("click", function () {
        user_menu_details.style.display = "block";
        profile_details.style.display = "none";    
        device_project.style.display = "none";
        device_container.style.display = "none";
        user_master_container.style.display = "none";
        plant_container.style.display = "none"; 
        sap_container.style.display = "none";
        user_project_association.style.display = "none";
        
});

