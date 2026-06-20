// Main module: routing + custom filter
var app = angular.module('lmsApp', ['ngRoute']);

// SPA routes
app.config(function($routeProvider){
  $routeProvider
    .when('/dashboard',   {templateUrl:'views/dashboard.html',   controller:'MainCtrl'})
    .when('/courses',     {templateUrl:'views/courses.html',     controller:'CourseCtrl'})
    .when('/assignments', {templateUrl:'views/assignments.html', controller:'AssignCtrl'})
    .when('/grades',      {templateUrl:'views/grades.html',      controller:'MainCtrl'})
    .otherwise({redirectTo:'/dashboard'});
});

// Custom filter: numeric score -> letter grade
app.filter('letter', function(){
  return function(g){ return g>=90?'A':g>=80?'B':g>=70?'C':g>=60?'D':'F'; };
});
