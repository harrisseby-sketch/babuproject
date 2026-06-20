// Assignments view: submission with Student ID validation
app.controller('AssignCtrl', function($scope, Data){
  $scope.s = Data;
  $scope.submit = function(a){
    if(a.sid !== Data.student.id){ a.err = 'Student ID does not match ('+Data.student.id+')'; return; }
    a.status = 'Submitted'; a.err = '';
  };
});
