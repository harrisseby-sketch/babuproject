// Courses view: search + status filter + enroll
app.controller('CourseCtrl', function($scope, Data){
  $scope.s = Data;
  $scope.byStatus = function(c){
    return $scope.statusFilter==='' || $scope.statusFilter===undefined
      || String(c.enrolled) === $scope.statusFilter;
  };
});
