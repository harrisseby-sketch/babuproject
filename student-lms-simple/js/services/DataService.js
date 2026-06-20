// Single service holding all data and business logic
app.service('Data', function(){
  this.student = {id:'STU8812', name:'Bernie Alfred'};

  this.courses = [
    {id:'CS-101', title:'Intro to AngularJS', instructor:'Dr. Turing',  desc:'Controllers, services, routing & directives.', enrolled:true,  progress:80},
    {id:'CS-102', title:'Database Systems',   instructor:'Prof. Hopper', desc:'SQL, normalisation and schemas.',              enrolled:true,  progress:45},
    {id:'CS-103', title:'Java OOP',           instructor:'Dr. Gosling',  desc:'Inheritance and polymorphism.',               enrolled:false, progress:0}
  ];

  this.assignments = [
    {id:'A1', course:'CS-101', title:'To-Do App',         due:'2026-06-30', status:'Graded',    grade:96,   feedback:'Excellent work!'},
    {id:'A2', course:'CS-101', title:'Progress Directive', due:'2026-06-25', status:'Submitted', grade:null},
    {id:'A3', course:'CS-102', title:'ER Diagram',         due:'2026-06-28', status:'Pending',   grade:null}
  ];

  this.enroll = function(c){ c.enrolled = true; };

  this.activeCount  = function(){ return this.courses.filter(function(c){return c.enrolled;}).length; };
  this.pendingCount = function(){ return this.assignments.filter(function(a){return a.status=='Pending';}).length; };

  // Cumulative GPA on a 4.0 scale from graded assignments
  this.gpa = function(){
    var g = this.assignments.filter(function(a){return a.status=='Graded';});
    if(!g.length) return 4;
    var pts = g.reduce(function(t,a){ return t + (a.grade>=90?4:a.grade>=80?3:a.grade>=70?2:a.grade>=60?1:0); }, 0);
    return pts/g.length;
  };
});
