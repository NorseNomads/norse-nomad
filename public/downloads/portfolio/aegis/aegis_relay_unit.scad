$fn=32;
variant = is_undef(variant) ? "graphite" : variant;
body_col = variant=="tan" ? [0.36,0.29,0.20] : variant=="white" ? [0.72,0.76,0.78] : [0.09,0.11,0.13];
metal_col = variant=="tan" ? [0.32,0.28,0.22] : variant=="white" ? [0.38,0.42,0.46] : [0.30,0.33,0.36];
accent_col = variant=="tan" ? [1.0,0.38,0.04] : variant=="white" ? [0.10,0.55,1.0] : [0.0,0.78,1.0];
warn_col = [0.95,0.20,0.04];

module box(sz=[100,70,45], c=[1,1,1]) { color(c) cube(sz, center=true); }
module relay(){
  box([100,70,45], body_col);
  // bevel-like corner guards
  for(sx=[-1,1]) for(sy=[-1,1]) translate([sx*48,sy*33,0]) box([7,7,49],metal_col);
  // top plate
  translate([0,0,24]) box([78,48,4],[0.04,0.05,0.06]);
  // handle uprights + grip
  translate([-24,0,35]) box([7,12,28],metal_col);
  translate([24,0,35]) box([7,12,28],metal_col);
  translate([0,0,47]) box([55,12,7],metal_col);
  translate([0,0,47]) box([40,8,9],[0.03,0.035,0.04]);
  // front frame/core
  translate([0,-36.2,3]) box([56,4,24],metal_col);
  translate([0,-38.5,3]) box([44,2,15],[0.01,0.03,0.04]);
  translate([0,-40,3]) box([34,1.5,8],accent_col);
  for(i=[-2:2]) translate([i*7,-41,3]) box([1.2,0.8,7],[0.7,1,1]);
  // warning slashes
  for(i=[-2:2]) translate([i*12,-37,-16]) rotate([0,0,25]) box([4,2,13],warn_col);
  // vents right side
  for(i=[-2:2]) translate([0,36.2,i*5]) box([28,2,2],[0.02,0.025,0.03]);
  // circular side ports
  translate([31,36.8,6]) rotate([90,0,0]) color(metal_col) cylinder(h=4,r=10,center=true);
  translate([31,39,6]) rotate([90,0,0]) color(accent_col) cylinder(h=1.5,r=4,center=true);
  translate([-30,36.8,6]) rotate([90,0,0]) color(metal_col) cylinder(h=4,r=8,center=true);
  // latches front
  for(x=[-36,36]){
    translate([x,-37,-2]) box([11,5,18],metal_col);
    translate([x,-40,-2]) box([5,2,9],[0.02,0.02,0.025]);
  }
  // feet
  for(sx=[-1,1]) for(sy=[-1,1]) translate([sx*38,sy*27,-25]) box([16,12,6],[0.025,0.03,0.035]);
}
relay();
