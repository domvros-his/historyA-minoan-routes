(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


// symbols:
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.tint1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.text = new cjs.Text("(Εμπορικοί δρόμοι)", "bold 30px 'Trebuchet MS'", "#FFFF99");
	this.text.textAlign = "center";
	this.text.lineHeight = 46;
	this.text.parent = this;
	this.text.setTransform(166.2,68);

	this.text_1 = new cjs.Text("Η Μινωική Κρήτη", "bold 40px 'Trebuchet MS'", "#FFFF99");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 58;
	this.text_1.parent = this;
	this.text_1.setTransform(166.2,2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text_1},{t:this.text}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.tint1, new cjs.Rectangle(0,0,332.4,116.4), null);


(lib.startbackMc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#9AC6F3").s().p("Ehj/A4QMAAAhwfMDH/AAAMAAABwfg");
	this.shape.setTransform(640,360);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.startbackMc, new cjs.Rectangle(0,0,1280,720), null);


(lib.pl_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AAJAfQgDgFAAgHIABgVIACgVIgOAAQgCAagDAMQgCAMgCAEQgCADgFAAQgDAAgDgBQgCgCAAgEQAAgDAEgFQAFgIADgIQAEgIABgSIgFAAQgGAAgEADQgCADgDAFIgDAAQACgIAEgGQADgFAEgBQADgCAJAAIAtAAIAAALIgRAAIgBAWIAAAJQAAALACACQADACADAAQAHAAABgJIADAAQgDAVgOgBQgGAAgEgDg");
	this.shape.setTransform(11.5,9.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#0099CC").s().p("AAJAfQgDgFAAgHIABgVIACgVIgOAAQgCAagDAMQgCAMgCAEQgCADgFAAQgDAAgDgBQgCgCAAgEQAAgDAEgFQAFgIADgIQAEgIABgSIgFAAQgGAAgEADQgCADgDAFIgDAAQACgIAEgGQADgFAEgBQADgCAJAAIAtAAIAAALIgRAAIgBAWIAAAJQAAALACACQADACADAAQAHAAABgJIADAAQgDAVgOgBQgGAAgEgDg");
	this.shape_1.setTransform(11.5,9.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_1}]},1).wait(1));

	// center
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#0099CC","#0099CC"],[0,1],-11,0,11,0).s().p("AhKBaQgPAAgKgLQgKgLAAgOIAAhrQAAgPAKgKQAKgLAPAAICVAAQAOAAAKALQALAKAAAPIAABrQAAAOgLALQgKALgOAAg");
	this.shape_2.setTransform(11,9);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AhKBaQgPAAgKgLQgKgLAAgOIAAhrQAAgPAKgKQAKgLAPAAICVAAQAOAAAKALQALAKAAAPIAABrQAAAOgLALQgKALgOAAg");
	this.shape_3.setTransform(11,9);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#66CCFF").s().p("AhKBaQgPAAgKgLQgKgLAAgOIAAhrQAAgPAKgKQAKgLAPAAICVAAQAOAAAKALQALAKAAAPIAABrQAAAOgLALQgKALgOAAg");
	this.shape_4.setTransform(11,9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2}]}).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).wait(1));

	// middle layer
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AhYBkQgPAAgKgMQgLgMAAgQIAAh3QAAgRALgLQAKgMAPAAICxAAQAPAAAKAMQALALAAARIAAB3QAAAQgLAMQgKAMgPAAg");
	this.shape_5.setTransform(11,9);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#3399CC").s().p("AhYBkQgPAAgKgMQgLgMAAgQIAAh3QAAgRALgLQAKgMAPAAICxAAQAPAAAKAMQALALAAARIAAB3QAAAQgLAMQgKAMgPAAg");
	this.shape_6.setTransform(11,9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5}]}).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_6}]},1).wait(1));

	// outer layer
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#006699").s().p("AhfBuQgTAAgNgNQgMgNAAgSIAAiDQAAgTAMgMQANgNATAAIDAAAQASAAANANQAMAMAAATIAACDQAAASgMANQgNANgSAAg");
	this.shape_7.setTransform(11,9);

	this.timeline.addTween(cjs.Tween.get(this.shape_7).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3,-2.4,28,22.4);


(lib.i_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgpAqQgSgRAAgZQAAgYASgRQARgSAYAAQAZAAARASQASARAAAYQAAAZgSARQgRASgZAAQgYAAgRgSgAgjgjQgOAPAAAUQAAAVAOAOQAPAPAUABQAVgBAOgPQAPgOAAgVQAAgUgPgPQgOgOgVAAQgUAAgPAOgAgJAtIAAg4IATAAIAAA4gAgIgVQgDgEAAgEQAAgFADgEQAEgDAEAAQAFAAADADQAFAEAAAFQAAAEgFAEQgDADgFAAQgEAAgEgDg");
	this.shape.setTransform(-0.2,-0.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#0099CC").s().p("AgpAqQgSgRAAgZQAAgYASgRQARgSAYAAQAZAAARASQASARAAAYQAAAZgSARQgRASgZAAQgYAAgRgSgAgjgjQgOAPAAAUQAAAVAOAOQAPAPAUABQAVgBAOgPQAPgOAAgVQAAgUgPgPQgOgOgVAAQgUAAgPAOgAgJAtIAAg4IATAAIAAA4gAgIgVQgDgEAAgEQAAgFADgEQAEgDAEAAQAFAAADADQAFAEAAAFQAAAEgFAEQgDADgFAAQgEAAgEgDg");
	this.shape_1.setTransform(-0.2,-0.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_1}]},1).wait(1));

	// center
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#0099CC","#0099CC"],[0,1],-11.6,0,11.6,0).s().p("AhOBaQgQAAgKgLQgLgKAAgPIAAhrQAAgPALgKQAKgLAQAAICdAAQAPAAALALQALAKAAAPIAABrQAAAPgLAKQgLAKgPABg");

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AhOBaQgQAAgKgLQgLgKAAgPIAAhrQAAgPALgKQAKgLAQAAICdAAQAPAAALALQALAKAAAPIAABrQAAAPgLAKQgLAKgPABg");

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#66CCFF").s().p("AhOBaQgQAAgKgLQgLgKAAgPIAAhrQAAgPALgKQAKgLAQAAICdAAQAPAAALALQALAKAAAPIAABrQAAAPgLAKQgLAKgPABg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2}]}).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).wait(1));

	// middle layer
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AhbBkQgQAAgLgMQgLgMAAgQIAAh3QAAgRALgLQALgMAQAAIC4AAQAPAAALAMQALALAAARIAAB3QAAAQgLAMQgLALgPABg");

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#3399CC").s().p("AhbBkQgQAAgLgMQgLgMAAgQIAAh3QAAgRALgLQALgMAQAAIC4AAQAPAAALAMQALALAAARIAAB3QAAAQgLAMQgLALgPABg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5}]}).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_6}]},1).wait(1));

	// outer layer
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#006699").s().p("AhfBuQgTAAgNgNQgMgNAAgSIAAiDQAAgTAMgMQANgNATAAIC/AAQASAAANANQANAMAAATIAACDQAAASgNANQgNAMgSABg");

	this.timeline.addTween(cjs.Tween.get(this.shape_7).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-14,-11,28,22);


(lib.h_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgfBEQADgMAAgLIAAhOQAAgNACgFQACgGAHgGQAGgEAKAAQALAAAIAGQAHAGAAALQAAAOgMAIQATAJAAASQAAAKgFAIQgFAIgHADQgGAEgJAAQgKAAgGgHIAAANQAAAOgDAKgAgJg7QgEADgCAEIgBAOIAAA+QAGAJAKAAQAJAAAEgHQAFgHAAgLQAAgHgDgHQgDgJgFgEIgHABQgHAAAAgEQAAgEAGAAIAJACQAFgJAAgKQAAgJgEgFQgEgFgGAAQgFAAgDADg");
	this.shape.setTransform(11.8,9.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#0099CC").s().p("AgfBEQADgMAAgLIAAhOQAAgNACgFQACgGAHgGQAGgEAKAAQALAAAIAGQAHAGAAALQAAAOgMAIQATAJAAASQAAAKgFAIQgFAIgHADQgGAEgJAAQgKAAgGgHIAAANQAAAOgDAKgAgJg7QgEADgCAEIgBAOIAAA+QAGAJAKAAQAJAAAEgHQAFgHAAgLQAAgHgDgHQgDgJgFgEIgHABQgHAAAAgEQAAgEAGAAIAJACQAFgJAAgKQAAgJgEgFQgEgFgGAAQgFAAgDADg");
	this.shape_1.setTransform(11.8,9.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_1}]},1).wait(1));

	// center
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#0099CC","#0099CC"],[0,1],-11,0,11,0).s().p("AhKBaQgPAAgKgLQgKgLAAgOIAAhrQAAgPAKgKQAKgLAPAAICVAAQAOAAAKALQALAKAAAPIAABrQAAAOgLALQgKALgOAAg");
	this.shape_2.setTransform(11,9);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AhKBaQgPAAgKgLQgKgLAAgOIAAhrQAAgPAKgKQAKgLAPAAICVAAQAOAAAKALQALAKAAAPIAABrQAAAOgLALQgKALgOAAg");
	this.shape_3.setTransform(11,9);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#66CCFF").s().p("AhKBaQgPAAgKgLQgKgLAAgOIAAhrQAAgPAKgKQAKgLAPAAICVAAQAOAAAKALQALAKAAAPIAABrQAAAOgLALQgKALgOAAg");
	this.shape_4.setTransform(11,9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2}]}).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).wait(1));

	// middle layer
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AhYBkQgPAAgKgMQgLgMAAgQIAAh3QAAgRALgLQAKgMAPAAICxAAQAPAAAKAMQALALAAARIAAB3QAAAQgLAMQgKAMgPAAg");
	this.shape_5.setTransform(11,9);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#3399CC").s().p("AhYBkQgPAAgKgMQgLgMAAgQIAAh3QAAgRALgLQAKgMAPAAICxAAQAPAAAKAMQALALAAARIAAB3QAAAQgLAMQgKAMgPAAg");
	this.shape_6.setTransform(11,9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5}]}).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_6}]},1).wait(1));

	// outer layer
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#006699").s().p("AhfBuQgTAAgNgNQgMgNAAgSIAAiDQAAgTAMgMQANgNATAAIDAAAQASAAANANQAMAMAAATIAACDQAAASgMANQgNANgSAAg");
	this.shape_7.setTransform(11,9);

	this.timeline.addTween(cjs.Tween.get(this.shape_7).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3,-2.4,28,22.4);


(lib.p_text_back = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#999999").ss(1,1,1).p("EAnoAHHMhPsAAAIAAuNMBQJAAAIAAONIgTAA");
	this.shape.setTransform(373,45.5,1.454,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EFEFEF").s().p("EAnxAHHIgKAAMhPrAAAIAAuNMBQJAAAIAAONg");
	this.shape_1.setTransform(373,45.5,1.454,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.p_text_back, new cjs.Rectangle(-1,-1,748,93), null);


(lib.mctitle = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(1,1,1).p("EBf9AIoMi/5AAAEhf8gInMC/5AAA");
	this.shape.setTransform(640,55.2,1.042,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(204,204,204,0.6)").s().p("Ehf8AIoIAAxPMC/5AAAIAARPg");
	this.shape_1.setTransform(640,55.2,1.042,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mctitle, new cjs.Rectangle(-1,-1,1282,112.3), null);


(lib.mc1y = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("AnQGUIDtiZAiGCtIDzi9ADliMQCEh1BoiS");
	this.shape.setTransform(51.2,40.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("Al8EjIAhgxIAOAdIANAYgAgTAQIARAYIAQAaIg7ADgAFUkmIAUAVIAVAWIg6ANg");
	this.shape_1.setTransform(38.1,53.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1y, new cjs.Rectangle(0,-1,98.7,84.2), null);


(lib.mc1x = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("Aj+B+QiOCGhUCcABojBQimBkh5CBAHhmfIkiCa");
	this.shape.setTransform(48.1,44.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("Al7ETIgVgZIA5gLIgTA4gAgUgsIgPgYIA6gBIgcAzgAFkkKIgOgcIA8AFIgjAxg");
	this.shape_1.setTransform(60.6,29.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1x, new cjs.Rectangle(-1,0,101.7,87), null);


(lib.mc1w = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("ApHnzQCLC2DACSAiMidQBPCiCOCKAjKkAQhMiIgBiqAEAE1QCICLDABz");
	this.shape.setTransform(61.6,61.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AGIGeIA2AYIgUAPIgbAUgAABg3IA1AaIgZARIgZAPgAm+mLIA3AVIgWAUIgYASgAiMmmIAfgyIAcA0g");
	this.shape_1.setTransform(44.7,47.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1w, new cjs.Rectangle(0,0,121,119.1), null);


(lib.mc1v = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("Ah1g8QiDh/hjijAFcFfQi6h3iUiU");
	this.shape.setTransform(34.8,35.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("ADMDmIAQgaIAPgYIAcA0gAkGi6IASgVIAUgYIAUA4g");
	this.shape_1.setTransform(47.5,49.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1v, new cjs.Rectangle(-1,-1,74.9,73.9), null);


(lib.mc1u = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("AAgC6IjvjlADQCmQhJiagFjF");
	this.shape.setTransform(20.8,18.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AhuAbIASgYIAQgXIAZA1gAA5AAIAZgPIAYgRIAFA5g");
	this.shape_1.setTransform(33.4,36.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1u, new cjs.Rectangle(-1,-1,45.5,41.2), null);


(lib.mc1t = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("AUoC/QjjAkjpgaAlngqIGLB0A0njMQDLgbDmBVAD3B2IGSBJ");
	this.shape.setTransform(137.1,23.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AQkDAIA4gQIgNA5gAHEBrIA5gOIgIAcIgIAdgAiag2IA5gNIgIAcIgJAcgAxcjAIArgoIAIAfIAGAag");
	this.shape_1.setTransform(111.7,23.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1t, new cjs.Rectangle(0,0,270.1,46.7), null);


(lib.mc1s = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("Ai4AfQCYgzDZgK");
	this.shape.setTransform(23,3.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AgdAZIAegyIAOAZIAPAag");
	this.shape_1.setTransform(3,6.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1s, new cjs.Rectangle(0,-1,42.4,9.7), null);


(lib.mc1r = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("AmWhyQCVgBCoAuAA7gOQCzAmCpBb");
	this.shape.setTransform(45.8,14.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("ADNAnIA5gSIgHAfIgGAagAkFgsIAxghIACAeIADAdg");
	this.shape_1.setTransform(26.2,7.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1r, new cjs.Rectangle(0,0,87.4,27.1), null);


(lib.mc1q = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("AFrBrQiahViagiAgdgdQifhAiugN");
	this.shape.setTransform(36.3,10.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("ACkBYIATgXIATgXIAUA4gAjRhHIAMgaIAjAwIg7AGg");
	this.shape_1.setTransform(54.2,14.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1q, new cjs.Rectangle(-1,-1,77.4,25.7), null);


(lib.mc1p = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("ADAgMQjFgKi6Al");
	this.shape.setTransform(19.2,4.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AgVADIAIgfIApAoIg3ARg");
	this.shape_1.setTransform(40.6,2.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1p, new cjs.Rectangle(-1,0,44.5,7), null);


(lib.mc1o = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("ACUgIQiQAaiXgN");
	this.shape.setTransform(14.8,3.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AgTAAIgJgbIA5ANIgoAqg");
	this.shape_1.setTransform(31.5,2.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1o, new cjs.Rectangle(-1,0,35.4,5.6), null);


(lib.mc1n = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("ADIhjQipCEjmBD");
	this.shape.setTransform(20,13.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AgKADIgSgUIA5gKIgVA2g");
	this.shape_1.setTransform(41,2.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1n, new cjs.Rectangle(-1,0,44.9,24.1), null);


(lib.mc1m = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("ADLAfQjQABjFg+");
	this.shape.setTransform(20.3,3.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AgYAAIgBgcIAzAcIgyAdg");
	this.shape_1.setTransform(43.1,6.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1m, new cjs.Rectangle(-1,-1,46.7,10.3), null);


(lib.mc1l = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("ADVA0QjggijJhF");
	this.shape.setTransform(21.3,5.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AgXAAIADgdIAvAjIg1AYg");
	this.shape_1.setTransform(44.9,10.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1l, new cjs.Rectangle(-1,-1,48.6,14.3), null);


(lib.mc1k = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("AEtAZQkvg7kqAM");
	this.shape.setTransform(30.1,2.5);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AgUABIAHgdIApAoIg3ARg");
	this.shape_1.setTransform(62.4,4.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1k, new cjs.Rectangle(-1,-1,66.2,8.8), null);


(lib.mc1j = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("AEIgXQkFBWkKhD");
	this.shape.setTransform(26.4,5.4);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AgSACIgKgdIA5ALIglAsg");
	this.shape_1.setTransform(54.6,2.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1j, new cjs.Rectangle(-1,0,58.5,8.9), null);


(lib.mc1h = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("AhmCYQBFi6CIh1");
	this.shape.setTransform(13.5,15.2);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AgcgbIAfAHIAaAFIgnArg");
	this.shape_1.setTransform(2.9,32.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1h, new cjs.Rectangle(0,-1,24.8,36.3), null);


(lib.mc1g = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("AiLBNQBihRC1hI");
	this.shape.setTransform(17.7,7.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AgNgcIAVAWIAUASIg3ARg");
	this.shape_1.setTransform(2.8,16);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1g, new cjs.Rectangle(0,-1,32.7,19.9), null);


(lib.mc1f = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("AirBsQDPg8CIib");
	this.shape.setTransform(22.1,10.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AgcAOIAogpIAJAbIAIAcg");
	this.shape_1.setTransform(2.9,21.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1f, new cjs.Rectangle(0,-1,40.3,25.4), null);


(lib.mc1e = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("Ag1icQAWCuBVCL");
	this.shape.setTransform(8.3,20.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AgFgaIAiAtIgdAEIgcAEg");
	this.shape_1.setTransform(2.9,2.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1e, new cjs.Rectangle(0,0,14.8,37.5), null);


(lib.mc1d = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("AhXiVICwEr");
	this.shape.setTransform(11.6,19.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AgTgdIAuAjIgbAMIgaAMg");
	this.shape_1.setTransform(2.7,3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1d, new cjs.Rectangle(0,0,21.4,35.8), null);


(lib.mc1c = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("AhdhXIC7Cv");
	this.shape.setTransform(12.7,12.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AgbgcIA3ASIgXATIgUAUg");
	this.shape_1.setTransform(2.8,2.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1c, new cjs.Rectangle(0,0,23.1,22.3), null);


(lib.mc1b = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("AhqhqQBRCGCEBP");
	this.shape.setTransform(13.7,14.8);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AgZgdIAzAaIgWAOIgZATg");
	this.shape_1.setTransform(2.6,3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1b, new cjs.Rectangle(0,0,25.4,26.5), null);


(lib.mc1a = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CC0000").ss(2,1,1).p("AiQhHQCFBeCcAx");
	this.shape.setTransform(18.7,10);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#CC0000").s().p("AgcgZIA5AAIgQAbIgNAYg");
	this.shape_1.setTransform(2.9,2.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.mc1a, new cjs.Rectangle(0,0,34.2,18.1), null);


(lib.h_text_back = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#999999").ss(1,1,1).p("AVBG4MgqBAAAIAAtvMAqBAAAg");
	this.shape.setTransform(343.5,44,2.554,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#EFEFEF").s().p("A1AG4IAAtvMAqBAAAIAANvg");
	this.shape_1.setTransform(343.5,44,2.554,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.h_text_back, new cjs.Rectangle(-1,-1,689,90), null);


(lib.circle_city = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AgVAVQgIgJAAgMQAAgLAIgJQAJgJAMAAQAMAAAJAJQAJAJAAALQAAAMgJAJQgJAJgMAAQgMAAgJgJg");
	this.shape.setTransform(3,3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = getMCSymbolPrototype(lib.circle_city, new cjs.Rectangle(0,0,6,6), null);


(lib.btnb = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#666666").ss(2,1,1).p("A2LiIMAsXAAAQAyAAAAAyIAACtQAAAygyAAMgsXAAAQgyAAAAgyIAAitQAAgyAyAAg");
	this.shape.setTransform(147,13.7);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,255,0,0.2)").s().p("A2LCIQgyAAAAgxIAAisQAAgzAyAAMAsXAAAQAyAAAAAzIAACsQAAAxgyAAg");
	this.shape_1.setTransform(147,13.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = getMCSymbolPrototype(lib.btnb, new cjs.Rectangle(-1,-1,296,29.3), null);


(lib.p_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// text
	this.text = new cjs.Text("Διαδραστικός χάρτης των κύριων \nεμπορικών δρόμων της Μινωικής Κρήτης", "20px 'Trebuchet MS'");
	this.text.textAlign = "center";
	this.text.lineHeight = 26;
	this.text.parent = this;
	this.text.setTransform(192.9,8);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	// Layer 3
	this.instance = new lib.p_text_back();
	this.instance.parent = this;
	this.instance.setTransform(131.3,35.4,0.512,0.747,0,0,0,256.4,47.3);
	this.instance.shadow = new cjs.Shadow("rgba(0,0,0,1)",2,2,4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.p_mc, new cjs.Rectangle(-3.2,-3.3,396,82), null);


(lib.mc1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}
	this.frame_358 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(358).call(this.frame_358).wait(1));

	// Layer_50 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_337 = new cjs.Graphics().p("AgdAOIAAgaIA7AAIAAAag");
	var mask_graphics_338 = new cjs.Graphics().p("Ag0AkIAAhHIBpAAIAABHg");
	var mask_graphics_339 = new cjs.Graphics().p("AhLA7IAAh1ICYAAIAAB1g");
	var mask_graphics_340 = new cjs.Graphics().p("AhjBSIAAiiIDHAAIAACig");
	var mask_graphics_341 = new cjs.Graphics().p("Ah6BoIAAjPID1AAIAADPg");
	var mask_graphics_342 = new cjs.Graphics().p("AiSB/IAAj9IElAAIAAD9g");
	var mask_graphics_343 = new cjs.Graphics().p("AipCWIAAkqIFTAAIAAEqg");
	var mask_graphics_344 = new cjs.Graphics().p("AjACsIAAlXIGBAAIAAFXg");
	var mask_graphics_345 = new cjs.Graphics().p("AjXDDIAAmFIGwAAIAAGFg");
	var mask_graphics_346 = new cjs.Graphics().p("AjvDaIAAmyIHfAAIAAGyg");
	var mask_graphics_347 = new cjs.Graphics().p("AkGDwIAAnfIINAAIAAHfg");
	var mask_graphics_348 = new cjs.Graphics().p("AkdEHIAAoNII7AAIAAINg");
	var mask_graphics_349 = new cjs.Graphics().p("Ak1EeIAAo6IJrAAIAAI6g");
	var mask_graphics_350 = new cjs.Graphics().p("AlME0IAApnIKZAAIAAJng");
	var mask_graphics_351 = new cjs.Graphics().p("AljFLIAAqVILHAAIAAKVg");
	var mask_graphics_352 = new cjs.Graphics().p("Al7FhIAArBIL3AAIAALBg");
	var mask_graphics_353 = new cjs.Graphics().p("AmSF4IAArvIMlAAIAALvg");
	var mask_graphics_354 = new cjs.Graphics().p("AmpGPIAAsdINTAAIAAMdg");
	var mask_graphics_355 = new cjs.Graphics().p("AnBGlIAAtJIODAAIAANJg");
	var mask_graphics_356 = new cjs.Graphics().p("AnYG8IAAt3IOxAAIAAN3g");
	var mask_graphics_357 = new cjs.Graphics().p("AnvHTIAAulIPfAAIAAOlg");
	var mask_graphics_358 = new cjs.Graphics().p("AoHHpIAAvRIQPAAIAAPRg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(337).to({graphics:mask_graphics_337,x:350.9,y:128.8}).wait(1).to({graphics:mask_graphics_338,x:348.6,y:131}).wait(1).to({graphics:mask_graphics_339,x:346.2,y:133.3}).wait(1).to({graphics:mask_graphics_340,x:343.9,y:135.6}).wait(1).to({graphics:mask_graphics_341,x:341.5,y:137.8}).wait(1).to({graphics:mask_graphics_342,x:339.2,y:140.1}).wait(1).to({graphics:mask_graphics_343,x:336.9,y:142.4}).wait(1).to({graphics:mask_graphics_344,x:334.5,y:144.6}).wait(1).to({graphics:mask_graphics_345,x:332.2,y:146.9}).wait(1).to({graphics:mask_graphics_346,x:329.9,y:149.2}).wait(1).to({graphics:mask_graphics_347,x:327.5,y:151.4}).wait(1).to({graphics:mask_graphics_348,x:325.2,y:153.7}).wait(1).to({graphics:mask_graphics_349,x:322.8,y:156}).wait(1).to({graphics:mask_graphics_350,x:320.5,y:158.2}).wait(1).to({graphics:mask_graphics_351,x:318.2,y:160.5}).wait(1).to({graphics:mask_graphics_352,x:315.8,y:162.8}).wait(1).to({graphics:mask_graphics_353,x:313.5,y:165}).wait(1).to({graphics:mask_graphics_354,x:311.2,y:167.3}).wait(1).to({graphics:mask_graphics_355,x:308.8,y:169.6}).wait(1).to({graphics:mask_graphics_356,x:306.5,y:171.8}).wait(1).to({graphics:mask_graphics_357,x:304.2,y:174.1}).wait(1).to({graphics:mask_graphics_358,x:301.8,y:176.4}).wait(1));

	// mc1y
	this.mc1y = new lib.mc1y();
	this.mc1y.name = "mc1y";
	this.mc1y.parent = this;
	this.mc1y.setTransform(301.7,175.8,1,1,0,0,0,49.4,41.1);
	this.mc1y._off = true;

	var maskedShapeInstanceList = [this.mc1y];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1y).wait(337).to({_off:false},0).wait(22));

	// Layer_49 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_317 = new cjs.Graphics().p("AgJEoIAApPIATAAIAAJPg");
	var mask_1_graphics_318 = new cjs.Graphics().p("AgiEyIAApjIBFAAIAAJjg");
	var mask_1_graphics_319 = new cjs.Graphics().p("Ag7E7IAAp1IB3AAIAAJ1g");
	var mask_1_graphics_320 = new cjs.Graphics().p("AhUFEIAAqHICpAAIAAKHg");
	var mask_1_graphics_321 = new cjs.Graphics().p("AhtFNIAAqZIDbAAIAAKZg");
	var mask_1_graphics_322 = new cjs.Graphics().p("AiHFXIAAqtIEOAAIAAKtg");
	var mask_1_graphics_323 = new cjs.Graphics().p("AigFgIAAq/IFBAAIAAK/g");
	var mask_1_graphics_324 = new cjs.Graphics().p("Ai5FqIAArTIFzAAIAALTg");
	var mask_1_graphics_325 = new cjs.Graphics().p("AjSFzIAArlIGlAAIAALlg");
	var mask_1_graphics_326 = new cjs.Graphics().p("AjrF8IAAr3IHXAAIAAL3g");
	var mask_1_graphics_327 = new cjs.Graphics().p("AkEGGIAAsLIIJAAIAAMLg");
	var mask_1_graphics_328 = new cjs.Graphics().p("AkdGPIAAsdII7AAIAAMdg");
	var mask_1_graphics_329 = new cjs.Graphics().p("Ak2GYIAAswIJtAAIAAMwg");
	var mask_1_graphics_330 = new cjs.Graphics().p("AlPGiIAAtDIKfAAIAANDg");
	var mask_1_graphics_331 = new cjs.Graphics().p("AloGrIAAtVILRAAIAANVg");
	var mask_1_graphics_332 = new cjs.Graphics().p("AmCG1IAAtpIMEAAIAANpg");
	var mask_1_graphics_333 = new cjs.Graphics().p("AmbG+IAAt7IM3AAIAAN7g");
	var mask_1_graphics_334 = new cjs.Graphics().p("Am0HIIAAuOINpAAIAAOOg");
	var mask_1_graphics_335 = new cjs.Graphics().p("AnNHRIAAuhIObAAIAAOhg");
	var mask_1_graphics_336 = new cjs.Graphics().p("AnmHaIAAuzIPNAAIAAOzg");
	var mask_1_graphics_337 = new cjs.Graphics().p("An/HjIAAvFIP/AAIAAPFg");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:null,x:0,y:0}).wait(317).to({graphics:mask_1_graphics_317,x:250.7,y:188.7}).wait(1).to({graphics:mask_1_graphics_318,x:253.3,y:187.7}).wait(1).to({graphics:mask_1_graphics_319,x:255.9,y:186.8}).wait(1).to({graphics:mask_1_graphics_320,x:258.5,y:185.9}).wait(1).to({graphics:mask_1_graphics_321,x:261.2,y:184.9}).wait(1).to({graphics:mask_1_graphics_322,x:263.8,y:184}).wait(1).to({graphics:mask_1_graphics_323,x:266.4,y:183}).wait(1).to({graphics:mask_1_graphics_324,x:269,y:182.1}).wait(1).to({graphics:mask_1_graphics_325,x:271.6,y:181.2}).wait(1).to({graphics:mask_1_graphics_326,x:274.2,y:180.2}).wait(1).to({graphics:mask_1_graphics_327,x:276.8,y:179.3}).wait(1).to({graphics:mask_1_graphics_328,x:279.4,y:178.3}).wait(1).to({graphics:mask_1_graphics_329,x:282,y:177.4}).wait(1).to({graphics:mask_1_graphics_330,x:284.6,y:176.5}).wait(1).to({graphics:mask_1_graphics_331,x:287.3,y:175.5}).wait(1).to({graphics:mask_1_graphics_332,x:289.9,y:174.6}).wait(1).to({graphics:mask_1_graphics_333,x:292.5,y:173.7}).wait(1).to({graphics:mask_1_graphics_334,x:295.1,y:172.7}).wait(1).to({graphics:mask_1_graphics_335,x:297.7,y:171.8}).wait(1).to({graphics:mask_1_graphics_336,x:300.3,y:170.9}).wait(1).to({graphics:mask_1_graphics_337,x:302.9,y:169.9}).wait(22));

	// mc1x
	this.mc1x = new lib.mc1x();
	this.mc1x.name = "mc1x";
	this.mc1x.parent = this;
	this.mc1x.setTransform(303,170.9,1,1,0,0,0,49.9,43.5);
	this.mc1x._off = true;

	var maskedShapeInstanceList = [this.mc1x];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1x).wait(317).to({_off:false},0).wait(42));

	// Layer_48 (mask)
	var mask_2 = new cjs.Shape();
	mask_2._off = true;
	var mask_2_graphics_290 = new cjs.Graphics().p("AptATIAAglITbAAIAAAlg");
	var mask_2_graphics_291 = new cjs.Graphics().p("AptApIAAhRITbAAIAABRg");
	var mask_2_graphics_292 = new cjs.Graphics().p("AptA/IAAh9ITbAAIAAB9g");
	var mask_2_graphics_293 = new cjs.Graphics().p("AptBVIAAipITbAAIAACpg");
	var mask_2_graphics_294 = new cjs.Graphics().p("AptBqIAAjTITbAAIAADTg");
	var mask_2_graphics_295 = new cjs.Graphics().p("AptCBIAAkBITbAAIAAEBg");
	var mask_2_graphics_296 = new cjs.Graphics().p("AptCXIAAktITbAAIAAEtg");
	var mask_2_graphics_297 = new cjs.Graphics().p("AptCsIAAlXITbAAIAAFXg");
	var mask_2_graphics_298 = new cjs.Graphics().p("AptDCIAAmEITbAAIAAGEg");
	var mask_2_graphics_299 = new cjs.Graphics().p("AptDYIAAmvITbAAIAAGvg");
	var mask_2_graphics_300 = new cjs.Graphics().p("AptDuIAAnbITbAAIAAHbg");
	var mask_2_graphics_301 = new cjs.Graphics().p("AptEEIAAoHITbAAIAAIHg");
	var mask_2_graphics_302 = new cjs.Graphics().p("AptEaIAAozITbAAIAAIzg");
	var mask_2_graphics_303 = new cjs.Graphics().p("AptEwIAApfITbAAIAAJfg");
	var mask_2_graphics_304 = new cjs.Graphics().p("AptFGIAAqLITbAAIAAKLg");
	var mask_2_graphics_305 = new cjs.Graphics().p("AptFcIAAq3ITbAAIAAK3g");
	var mask_2_graphics_306 = new cjs.Graphics().p("AptFyIAArjITbAAIAALjg");
	var mask_2_graphics_307 = new cjs.Graphics().p("AptGIIAAsPITbAAIAAMPg");
	var mask_2_graphics_308 = new cjs.Graphics().p("AptGeIAAs7ITbAAIAAM7g");
	var mask_2_graphics_309 = new cjs.Graphics().p("AptG0IAAtnITbAAIAANng");
	var mask_2_graphics_310 = new cjs.Graphics().p("AptHKIAAuTITbAAIAAOTg");
	var mask_2_graphics_311 = new cjs.Graphics().p("AptHfIAAu9ITbAAIAAO9g");
	var mask_2_graphics_312 = new cjs.Graphics().p("AptH1IAAvpITbAAIAAPpg");
	var mask_2_graphics_313 = new cjs.Graphics().p("AptIMIAAwXITbAAIAAQXg");
	var mask_2_graphics_314 = new cjs.Graphics().p("AptIhIAAxBITbAAIAARBg");
	var mask_2_graphics_315 = new cjs.Graphics().p("AptI3IAAxtITbAAIAARtg");
	var mask_2_graphics_316 = new cjs.Graphics().p("AptJNIAAyZITbAAIAASZg");
	var mask_2_graphics_317 = new cjs.Graphics().p("AkYRnIAAzFITcAAIAATFg");

	this.timeline.addTween(cjs.Tween.get(mask_2).to({graphics:null,x:0,y:0}).wait(290).to({graphics:mask_2_graphics_290,x:130.6,y:224.5}).wait(1).to({graphics:mask_2_graphics_291,x:130.6,y:222.2}).wait(1).to({graphics:mask_2_graphics_292,x:130.6,y:220}).wait(1).to({graphics:mask_2_graphics_293,x:130.6,y:217.8}).wait(1).to({graphics:mask_2_graphics_294,x:130.6,y:215.6}).wait(1).to({graphics:mask_2_graphics_295,x:130.6,y:213.3}).wait(1).to({graphics:mask_2_graphics_296,x:130.6,y:211.1}).wait(1).to({graphics:mask_2_graphics_297,x:130.6,y:208.9}).wait(1).to({graphics:mask_2_graphics_298,x:130.6,y:206.7}).wait(1).to({graphics:mask_2_graphics_299,x:130.6,y:204.4}).wait(1).to({graphics:mask_2_graphics_300,x:130.6,y:202.2}).wait(1).to({graphics:mask_2_graphics_301,x:130.6,y:200}).wait(1).to({graphics:mask_2_graphics_302,x:130.6,y:197.8}).wait(1).to({graphics:mask_2_graphics_303,x:130.6,y:195.5}).wait(1).to({graphics:mask_2_graphics_304,x:130.6,y:193.3}).wait(1).to({graphics:mask_2_graphics_305,x:130.6,y:191.1}).wait(1).to({graphics:mask_2_graphics_306,x:130.6,y:188.8}).wait(1).to({graphics:mask_2_graphics_307,x:130.6,y:186.6}).wait(1).to({graphics:mask_2_graphics_308,x:130.6,y:184.4}).wait(1).to({graphics:mask_2_graphics_309,x:130.6,y:182.2}).wait(1).to({graphics:mask_2_graphics_310,x:130.6,y:180}).wait(1).to({graphics:mask_2_graphics_311,x:130.6,y:177.7}).wait(1).to({graphics:mask_2_graphics_312,x:130.6,y:175.5}).wait(1).to({graphics:mask_2_graphics_313,x:130.6,y:173.3}).wait(1).to({graphics:mask_2_graphics_314,x:130.6,y:171}).wait(1).to({graphics:mask_2_graphics_315,x:130.6,y:168.8}).wait(1).to({graphics:mask_2_graphics_316,x:130.6,y:166.6}).wait(1).to({graphics:mask_2_graphics_317,x:96.4,y:112.7}).wait(42));

	// mc1w
	this.mc1w = new lib.mc1w();
	this.mc1w.name = "mc1w";
	this.mc1w.parent = this;
	this.mc1w.setTransform(129.9,162.7,1,1,0,0,0,60.5,59.5);
	this.mc1w._off = true;

	var maskedShapeInstanceList = [this.mc1w];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_2;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1w).wait(290).to({_off:false},0).wait(69));

	// Layer_47 (mask)
	var mask_3 = new cjs.Shape();
	mask_3._off = true;
	var mask_3_graphics_266 = new cjs.Graphics().p("AjIAHIAAgNIGRAAIAAANg");
	var mask_3_graphics_267 = new cjs.Graphics().p("AjRAYIAAgvIGjAAIAAAvg");
	var mask_3_graphics_268 = new cjs.Graphics().p("AjZAoIAAhPIGzAAIAABPg");
	var mask_3_graphics_269 = new cjs.Graphics().p("AjiA4IAAhwIHFAAIAABwg");
	var mask_3_graphics_270 = new cjs.Graphics().p("AjrBJIAAiRIHXAAIAACRg");
	var mask_3_graphics_271 = new cjs.Graphics().p("AjzBZIAAixIHnAAIAACxg");
	var mask_3_graphics_272 = new cjs.Graphics().p("Aj8BqIAAjTIH5AAIAADTg");
	var mask_3_graphics_273 = new cjs.Graphics().p("AkFB6IAAjzIILAAIAADzg");
	var mask_3_graphics_274 = new cjs.Graphics().p("AkNCLIAAkVIIbAAIAAEVg");
	var mask_3_graphics_275 = new cjs.Graphics().p("AkWCbIAAk1IItAAIAAE1g");
	var mask_3_graphics_276 = new cjs.Graphics().p("AkfCsIAAlXII/AAIAAFXg");
	var mask_3_graphics_277 = new cjs.Graphics().p("AknC8IAAl3IJPAAIAAF3g");
	var mask_3_graphics_278 = new cjs.Graphics().p("AkwDNIAAmZIJhAAIAAGZg");
	var mask_3_graphics_279 = new cjs.Graphics().p("Ak5DdIAAm5IJzAAIAAG5g");
	var mask_3_graphics_280 = new cjs.Graphics().p("AlBDtIAAnaIKDAAIAAHag");
	var mask_3_graphics_281 = new cjs.Graphics().p("AlKD+IAAn7IKVAAIAAH7g");
	var mask_3_graphics_282 = new cjs.Graphics().p("AlTEOIAAobIKnAAIAAIbg");
	var mask_3_graphics_283 = new cjs.Graphics().p("AlbEfIAAo9IK3AAIAAI9g");
	var mask_3_graphics_284 = new cjs.Graphics().p("AlkEvIAApdILJAAIAAJdg");
	var mask_3_graphics_285 = new cjs.Graphics().p("AltFAIAAp/ILbAAIAAJ/g");
	var mask_3_graphics_286 = new cjs.Graphics().p("Al1FQIAAqfILrAAIAAKfg");
	var mask_3_graphics_287 = new cjs.Graphics().p("Al+FhIAArBIL9AAIAALBg");
	var mask_3_graphics_288 = new cjs.Graphics().p("AmHFxIAArhIMPAAIAALhg");
	var mask_3_graphics_289 = new cjs.Graphics().p("AmPGBIAAsCIMfAAIAAMCg");
	var mask_3_graphics_290 = new cjs.Graphics().p("AmYGSIAAsjIMxAAIAAMjg");

	this.timeline.addTween(cjs.Tween.get(mask_3).to({graphics:null,x:0,y:0}).wait(266).to({graphics:mask_3_graphics_266,x:142.1,y:142.9}).wait(1).to({graphics:mask_3_graphics_267,x:143,y:144.5}).wait(1).to({graphics:mask_3_graphics_268,x:143.8,y:146.2}).wait(1).to({graphics:mask_3_graphics_269,x:144.7,y:147.8}).wait(1).to({graphics:mask_3_graphics_270,x:145.6,y:149.4}).wait(1).to({graphics:mask_3_graphics_271,x:146.4,y:151.1}).wait(1).to({graphics:mask_3_graphics_272,x:147.3,y:152.7}).wait(1).to({graphics:mask_3_graphics_273,x:148.2,y:154.4}).wait(1).to({graphics:mask_3_graphics_274,x:149,y:156}).wait(1).to({graphics:mask_3_graphics_275,x:149.9,y:157.7}).wait(1).to({graphics:mask_3_graphics_276,x:150.8,y:159.3}).wait(1).to({graphics:mask_3_graphics_277,x:151.6,y:161}).wait(1).to({graphics:mask_3_graphics_278,x:152.5,y:162.6}).wait(1).to({graphics:mask_3_graphics_279,x:153.4,y:164.3}).wait(1).to({graphics:mask_3_graphics_280,x:154.2,y:165.9}).wait(1).to({graphics:mask_3_graphics_281,x:155.1,y:167.6}).wait(1).to({graphics:mask_3_graphics_282,x:156,y:169.2}).wait(1).to({graphics:mask_3_graphics_283,x:156.8,y:170.8}).wait(1).to({graphics:mask_3_graphics_284,x:157.7,y:172.5}).wait(1).to({graphics:mask_3_graphics_285,x:158.6,y:174.1}).wait(1).to({graphics:mask_3_graphics_286,x:159.4,y:175.8}).wait(1).to({graphics:mask_3_graphics_287,x:160.3,y:177.4}).wait(1).to({graphics:mask_3_graphics_288,x:161.2,y:179.1}).wait(1).to({graphics:mask_3_graphics_289,x:162,y:180.7}).wait(1).to({graphics:mask_3_graphics_290,x:162.9,y:182.4}).wait(69));

	// mc1v
	this.mc1v = new lib.mc1v();
	this.mc1v.name = "mc1v";
	this.mc1v.parent = this;
	this.mc1v.setTransform(162.1,183.8,1,1,0,0,0,36.4,36);
	this.mc1v._off = true;

	var maskedShapeInstanceList = [this.mc1v];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_3;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1v).wait(266).to({_off:false},0).wait(93));

	// Layer_46 (mask)
	var mask_4 = new cjs.Shape();
	mask_4._off = true;
	var mask_4_graphics_246 = new cjs.Graphics().p("Ai+AgIAAg/IF9AAIAAA/g");
	var mask_4_graphics_247 = new cjs.Graphics().p("AjCAtIAAhZIGFAAIAABZg");
	var mask_4_graphics_248 = new cjs.Graphics().p("AjGA6IAAhzIGNAAIAABzg");
	var mask_4_graphics_249 = new cjs.Graphics().p("AjLBHIAAiNIGXAAIAACNg");
	var mask_4_graphics_250 = new cjs.Graphics().p("AjPBUIAAinIGfAAIAACng");
	var mask_4_graphics_251 = new cjs.Graphics().p("AjTBhIAAjBIGnAAIAADBg");
	var mask_4_graphics_252 = new cjs.Graphics().p("AjXBuIAAjbIGvAAIAADbg");
	var mask_4_graphics_253 = new cjs.Graphics().p("AjbB7IAAj1IG3AAIAAD1g");
	var mask_4_graphics_254 = new cjs.Graphics().p("AjgCHIAAkNIHAAAIAAENg");
	var mask_4_graphics_255 = new cjs.Graphics().p("AjkCUIAAknIHJAAIAAEng");
	var mask_4_graphics_256 = new cjs.Graphics().p("AjoChIAAlBIHRAAIAAFBg");
	var mask_4_graphics_257 = new cjs.Graphics().p("AjsCuIAAlbIHZAAIAAFbg");
	var mask_4_graphics_258 = new cjs.Graphics().p("AjwC7IAAl1IHhAAIAAF1g");
	var mask_4_graphics_259 = new cjs.Graphics().p("Aj1DIIAAmPIHqAAIAAGPg");
	var mask_4_graphics_260 = new cjs.Graphics().p("Aj5DVIAAmpIHzAAIAAGpg");
	var mask_4_graphics_261 = new cjs.Graphics().p("Aj9DiIAAnDIH7AAIAAHDg");
	var mask_4_graphics_262 = new cjs.Graphics().p("AkBDvIAAndIIDAAIAAHdg");
	var mask_4_graphics_263 = new cjs.Graphics().p("AkFD8IAAn3IILAAIAAH3g");
	var mask_4_graphics_264 = new cjs.Graphics().p("AkKEJIAAoRIIVAAIAAIRg");
	var mask_4_graphics_265 = new cjs.Graphics().p("AkOEVIAAopIIdAAIAAIpg");
	var mask_4_graphics_266 = new cjs.Graphics().p("AkSEiIAApDIIlAAIAAJDg");

	this.timeline.addTween(cjs.Tween.get(mask_4).to({graphics:null,x:0,y:0}).wait(246).to({graphics:mask_4_graphics_246,x:93.3,y:92.2}).wait(1).to({graphics:mask_4_graphics_247,x:93.7,y:93.5}).wait(1).to({graphics:mask_4_graphics_248,x:94.1,y:94.7}).wait(1).to({graphics:mask_4_graphics_249,x:94.6,y:96}).wait(1).to({graphics:mask_4_graphics_250,x:95,y:97.3}).wait(1).to({graphics:mask_4_graphics_251,x:95.4,y:98.6}).wait(1).to({graphics:mask_4_graphics_252,x:95.8,y:99.9}).wait(1).to({graphics:mask_4_graphics_253,x:96.2,y:101.2}).wait(1).to({graphics:mask_4_graphics_254,x:96.7,y:102.5}).wait(1).to({graphics:mask_4_graphics_255,x:97.1,y:103.8}).wait(1).to({graphics:mask_4_graphics_256,x:97.5,y:105.1}).wait(1).to({graphics:mask_4_graphics_257,x:97.9,y:106.3}).wait(1).to({graphics:mask_4_graphics_258,x:98.3,y:107.6}).wait(1).to({graphics:mask_4_graphics_259,x:98.8,y:108.9}).wait(1).to({graphics:mask_4_graphics_260,x:99.2,y:110.2}).wait(1).to({graphics:mask_4_graphics_261,x:99.6,y:111.5}).wait(1).to({graphics:mask_4_graphics_262,x:100,y:112.8}).wait(1).to({graphics:mask_4_graphics_263,x:100.4,y:114.1}).wait(1).to({graphics:mask_4_graphics_264,x:100.9,y:115.4}).wait(1).to({graphics:mask_4_graphics_265,x:101.3,y:116.7}).wait(1).to({graphics:mask_4_graphics_266,x:101.7,y:118}).wait(93));

	// mc1u
	this.mc1u = new lib.mc1u();
	this.mc1u.name = "mc1u";
	this.mc1u.parent = this;
	this.mc1u.setTransform(98.3,117.4,1,1,0,0,0,21.7,19.6);
	this.mc1u._off = true;

	var maskedShapeInstanceList = [this.mc1u];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_4;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1u).wait(246).to({_off:false},0).wait(113));

	// Layer_45 (mask)
	var mask_5 = new cjs.Shape();
	mask_5._off = true;
	var mask_5_graphics_206 = new cjs.Graphics().p("AgGE7IAAp1IANAAIAAJ1g");
	var mask_5_graphics_207 = new cjs.Graphics().p("AgoE7IAAp1IBRAAIAAJ1g");
	var mask_5_graphics_208 = new cjs.Graphics().p("AhLE7IAAp1ICXAAIAAJ1g");
	var mask_5_graphics_209 = new cjs.Graphics().p("AhtE7IAAp1IDbAAIAAJ1g");
	var mask_5_graphics_210 = new cjs.Graphics().p("AiQE7IAAp1IEgAAIAAJ1g");
	var mask_5_graphics_211 = new cjs.Graphics().p("AiyE7IAAp1IFlAAIAAJ1g");
	var mask_5_graphics_212 = new cjs.Graphics().p("AjUE7IAAp1IGpAAIAAJ1g");
	var mask_5_graphics_213 = new cjs.Graphics().p("Aj3E7IAAp1IHuAAIAAJ1g");
	var mask_5_graphics_214 = new cjs.Graphics().p("AkZE7IAAp1IIzAAIAAJ1g");
	var mask_5_graphics_215 = new cjs.Graphics().p("Ak7E7IAAp1IJ3AAIAAJ1g");
	var mask_5_graphics_216 = new cjs.Graphics().p("AleE7IAAp1IK8AAIAAJ1g");
	var mask_5_graphics_217 = new cjs.Graphics().p("AmAE7IAAp1IMBAAIAAJ1g");
	var mask_5_graphics_218 = new cjs.Graphics().p("AmjE7IAAp1INHAAIAAJ1g");
	var mask_5_graphics_219 = new cjs.Graphics().p("AnFE7IAAp1IOLAAIAAJ1g");
	var mask_5_graphics_220 = new cjs.Graphics().p("AnnE7IAAp1IPPAAIAAJ1g");
	var mask_5_graphics_221 = new cjs.Graphics().p("AoKE7IAAp1IQUAAIAAJ1g");
	var mask_5_graphics_222 = new cjs.Graphics().p("AosE7IAAp1IRZAAIAAJ1g");
	var mask_5_graphics_223 = new cjs.Graphics().p("ApPE7IAAp1ISfAAIAAJ1g");
	var mask_5_graphics_224 = new cjs.Graphics().p("ApxE7IAAp1ITjAAIAAJ1g");
	var mask_5_graphics_225 = new cjs.Graphics().p("AqTE7IAAp1IUnAAIAAJ1g");
	var mask_5_graphics_226 = new cjs.Graphics().p("Aq2E7IAAp1IVtAAIAAJ1g");
	var mask_5_graphics_227 = new cjs.Graphics().p("ArYE7IAAp1IWxAAIAAJ1g");
	var mask_5_graphics_228 = new cjs.Graphics().p("Ar6E7IAAp1IX1AAIAAJ1g");
	var mask_5_graphics_229 = new cjs.Graphics().p("AscE7IAAp1IY5AAIAAJ1g");
	var mask_5_graphics_230 = new cjs.Graphics().p("As/E7IAAp1IZ/AAIAAJ1g");
	var mask_5_graphics_231 = new cjs.Graphics().p("AthE7IAAp1IbDAAIAAJ1g");
	var mask_5_graphics_232 = new cjs.Graphics().p("AuDE7IAAp1IcHAAIAAJ1g");
	var mask_5_graphics_233 = new cjs.Graphics().p("AumE7IAAp1IdNAAIAAJ1g");
	var mask_5_graphics_234 = new cjs.Graphics().p("AvIE7IAAp1IeRAAIAAJ1g");
	var mask_5_graphics_235 = new cjs.Graphics().p("AvqE7IAAp1IfWAAIAAJ1g");
	var mask_5_graphics_236 = new cjs.Graphics().p("AwNE7IAAp1MAgbAAAIAAJ1g");
	var mask_5_graphics_237 = new cjs.Graphics().p("AwwE7IAAp1MAhgAAAIAAJ1g");
	var mask_5_graphics_238 = new cjs.Graphics().p("AxSE7IAAp1MAilAAAIAAJ1g");
	var mask_5_graphics_239 = new cjs.Graphics().p("Ax0E7IAAp1MAjpAAAIAAJ1g");
	var mask_5_graphics_240 = new cjs.Graphics().p("AyXE7IAAp1MAkuAAAIAAJ1g");
	var mask_5_graphics_241 = new cjs.Graphics().p("Ay5E7IAAp1MAlzAAAIAAJ1g");
	var mask_5_graphics_242 = new cjs.Graphics().p("AzbE7IAAp1MAm3AAAIAAJ1g");
	var mask_5_graphics_243 = new cjs.Graphics().p("Az+E7IAAp1MAn9AAAIAAJ1g");
	var mask_5_graphics_244 = new cjs.Graphics().p("A0gE7IAAp1MApBAAAIAAJ1g");
	var mask_5_graphics_245 = new cjs.Graphics().p("A1DE7IAAp1MAqHAAAIAAJ1g");
	var mask_5_graphics_246 = new cjs.Graphics().p("A1lE7IAAp1MArLAAAIAAJ1g");

	this.timeline.addTween(cjs.Tween.get(mask_5).to({graphics:null,x:0,y:0}).wait(206).to({graphics:mask_5_graphics_206,x:345.4,y:110.7}).wait(1).to({graphics:mask_5_graphics_207,x:341.9,y:110.7}).wait(1).to({graphics:mask_5_graphics_208,x:338.4,y:110.7}).wait(1).to({graphics:mask_5_graphics_209,x:335,y:110.7}).wait(1).to({graphics:mask_5_graphics_210,x:331.5,y:110.7}).wait(1).to({graphics:mask_5_graphics_211,x:328,y:110.7}).wait(1).to({graphics:mask_5_graphics_212,x:324.5,y:110.7}).wait(1).to({graphics:mask_5_graphics_213,x:321.1,y:110.7}).wait(1).to({graphics:mask_5_graphics_214,x:317.6,y:110.7}).wait(1).to({graphics:mask_5_graphics_215,x:314.1,y:110.7}).wait(1).to({graphics:mask_5_graphics_216,x:310.7,y:110.7}).wait(1).to({graphics:mask_5_graphics_217,x:307.2,y:110.7}).wait(1).to({graphics:mask_5_graphics_218,x:303.7,y:110.7}).wait(1).to({graphics:mask_5_graphics_219,x:300.2,y:110.7}).wait(1).to({graphics:mask_5_graphics_220,x:296.8,y:110.7}).wait(1).to({graphics:mask_5_graphics_221,x:293.3,y:110.7}).wait(1).to({graphics:mask_5_graphics_222,x:289.8,y:110.7}).wait(1).to({graphics:mask_5_graphics_223,x:286.4,y:110.7}).wait(1).to({graphics:mask_5_graphics_224,x:282.9,y:110.7}).wait(1).to({graphics:mask_5_graphics_225,x:279.4,y:110.7}).wait(1).to({graphics:mask_5_graphics_226,x:276,y:110.7}).wait(1).to({graphics:mask_5_graphics_227,x:272.5,y:110.7}).wait(1).to({graphics:mask_5_graphics_228,x:269,y:110.7}).wait(1).to({graphics:mask_5_graphics_229,x:265.5,y:110.7}).wait(1).to({graphics:mask_5_graphics_230,x:262.1,y:110.7}).wait(1).to({graphics:mask_5_graphics_231,x:258.6,y:110.7}).wait(1).to({graphics:mask_5_graphics_232,x:255.1,y:110.7}).wait(1).to({graphics:mask_5_graphics_233,x:251.7,y:110.7}).wait(1).to({graphics:mask_5_graphics_234,x:248.2,y:110.7}).wait(1).to({graphics:mask_5_graphics_235,x:244.7,y:110.7}).wait(1).to({graphics:mask_5_graphics_236,x:241.3,y:110.7}).wait(1).to({graphics:mask_5_graphics_237,x:237.8,y:110.7}).wait(1).to({graphics:mask_5_graphics_238,x:234.3,y:110.7}).wait(1).to({graphics:mask_5_graphics_239,x:230.8,y:110.7}).wait(1).to({graphics:mask_5_graphics_240,x:227.4,y:110.7}).wait(1).to({graphics:mask_5_graphics_241,x:223.9,y:110.7}).wait(1).to({graphics:mask_5_graphics_242,x:220.4,y:110.7}).wait(1).to({graphics:mask_5_graphics_243,x:216.9,y:110.7}).wait(1).to({graphics:mask_5_graphics_244,x:213.5,y:110.7}).wait(1).to({graphics:mask_5_graphics_245,x:210,y:110.7}).wait(1).to({graphics:mask_5_graphics_246,x:206.5,y:110.7}).wait(113));

	// mc1t
	this.mc1t = new lib.mc1t();
	this.mc1t.name = "mc1t";
	this.mc1t.parent = this;
	this.mc1t.setTransform(206.4,110,1,1,0,0,0,135.1,23.3);
	this.mc1t._off = true;

	var maskedShapeInstanceList = [this.mc1t];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_5;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1t).wait(206).to({_off:false},0).wait(153));

	// Layer_44 (mask)
	var mask_6 = new cjs.Shape();
	mask_6._off = true;
	var mask_6_graphics_190 = new cjs.Graphics().p("AgIBCIAAiDIARAAIAACDg");
	var mask_6_graphics_191 = new cjs.Graphics().p("AgWBCIAAiDIAsAAIAACDg");
	var mask_6_graphics_192 = new cjs.Graphics().p("AgiBCIAAiDIBGAAIAACDg");
	var mask_6_graphics_193 = new cjs.Graphics().p("AgwBCIAAiDIBhAAIAACDg");
	var mask_6_graphics_194 = new cjs.Graphics().p("Ag9BCIAAiDIB7AAIAACDg");
	var mask_6_graphics_195 = new cjs.Graphics().p("AhKBCIAAiDICVAAIAACDg");
	var mask_6_graphics_196 = new cjs.Graphics().p("AhXBCIAAiDICvAAIAACDg");
	var mask_6_graphics_197 = new cjs.Graphics().p("AhkBCIAAiDIDJAAIAACDg");
	var mask_6_graphics_198 = new cjs.Graphics().p("AhxBCIAAiDIDjAAIAACDg");
	var mask_6_graphics_199 = new cjs.Graphics().p("Ah/BCIAAiDID/AAIAACDg");
	var mask_6_graphics_200 = new cjs.Graphics().p("AiMBCIAAiDIEZAAIAACDg");
	var mask_6_graphics_201 = new cjs.Graphics().p("AiZBCIAAiDIEzAAIAACDg");
	var mask_6_graphics_202 = new cjs.Graphics().p("AimBCIAAiDIFNAAIAACDg");
	var mask_6_graphics_203 = new cjs.Graphics().p("AizBCIAAiDIFnAAIAACDg");
	var mask_6_graphics_204 = new cjs.Graphics().p("AjABCIAAiDIGBAAIAACDg");
	var mask_6_graphics_205 = new cjs.Graphics().p("AjNBCIAAiDIGbAAIAACDg");
	var mask_6_graphics_206 = new cjs.Graphics().p("AjbBCIAAiDIG3AAIAACDg");

	this.timeline.addTween(cjs.Tween.get(mask_6).to({graphics:null,x:0,y:0}).wait(190).to({graphics:mask_6_graphics_190,x:404.4,y:77.3}).wait(1).to({graphics:mask_6_graphics_191,x:403,y:77.3}).wait(1).to({graphics:mask_6_graphics_192,x:401.5,y:77.3}).wait(1).to({graphics:mask_6_graphics_193,x:400.1,y:77.3}).wait(1).to({graphics:mask_6_graphics_194,x:398.7,y:77.3}).wait(1).to({graphics:mask_6_graphics_195,x:397.2,y:77.3}).wait(1).to({graphics:mask_6_graphics_196,x:395.8,y:77.3}).wait(1).to({graphics:mask_6_graphics_197,x:394.4,y:77.3}).wait(1).to({graphics:mask_6_graphics_198,x:393,y:77.3}).wait(1).to({graphics:mask_6_graphics_199,x:391.5,y:77.3}).wait(1).to({graphics:mask_6_graphics_200,x:390.1,y:77.3}).wait(1).to({graphics:mask_6_graphics_201,x:388.7,y:77.3}).wait(1).to({graphics:mask_6_graphics_202,x:387.2,y:77.3}).wait(1).to({graphics:mask_6_graphics_203,x:385.8,y:77.3}).wait(1).to({graphics:mask_6_graphics_204,x:384.4,y:77.3}).wait(1).to({graphics:mask_6_graphics_205,x:382.9,y:77.3}).wait(1).to({graphics:mask_6_graphics_206,x:381.5,y:77.3}).wait(153));

	// mc1s
	this.mc1s = new lib.mc1s();
	this.mc1s.name = "mc1s";
	this.mc1s.parent = this;
	this.mc1s.setTransform(380.7,79.1,1,1,0,0,0,21.2,3.9);
	this.mc1s._off = true;

	var maskedShapeInstanceList = [this.mc1s];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_6;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1s).wait(190).to({_off:false},0).wait(169));

	// Layer_43 (mask)
	var mask_7 = new cjs.Shape();
	mask_7._off = true;
	var mask_7_graphics_169 = new cjs.Graphics().p("EAnTAINIAAliIAOAAIAAFig");
	var mask_7_graphics_170 = new cjs.Graphics().p("AgjCxIAAlhIBHAAIAAFhg");
	var mask_7_graphics_171 = new cjs.Graphics().p("AhBCxIAAlhICDAAIAAFhg");
	var mask_7_graphics_172 = new cjs.Graphics().p("AheCxIAAlhIC9AAIAAFhg");
	var mask_7_graphics_173 = new cjs.Graphics().p("Ah7CxIAAlhID4AAIAAFhg");
	var mask_7_graphics_174 = new cjs.Graphics().p("AiZCxIAAlhIEzAAIAAFhg");
	var mask_7_graphics_175 = new cjs.Graphics().p("Ai2CxIAAlhIFtAAIAAFhg");
	var mask_7_graphics_176 = new cjs.Graphics().p("AjUCxIAAlhIGoAAIAAFhg");
	var mask_7_graphics_177 = new cjs.Graphics().p("AjxCxIAAlhIHjAAIAAFhg");
	var mask_7_graphics_178 = new cjs.Graphics().p("AkPCxIAAlhIIfAAIAAFhg");
	var mask_7_graphics_179 = new cjs.Graphics().p("AksCxIAAlhIJZAAIAAFhg");
	var mask_7_graphics_180 = new cjs.Graphics().p("Ak3CxIAAlhIJvAAIAAFhg");
	var mask_7_graphics_181 = new cjs.Graphics().p("AlDCxIAAlhIKHAAIAAFhg");
	var mask_7_graphics_182 = new cjs.Graphics().p("AlPCxIAAlhIKfAAIAAFhg");
	var mask_7_graphics_183 = new cjs.Graphics().p("AlbCxIAAlhIK3AAIAAFhg");
	var mask_7_graphics_184 = new cjs.Graphics().p("AlnCxIAAlhILPAAIAAFhg");
	var mask_7_graphics_185 = new cjs.Graphics().p("AlyCxIAAlhILlAAIAAFhg");
	var mask_7_graphics_186 = new cjs.Graphics().p("Al+CxIAAlhIL9AAIAAFhg");
	var mask_7_graphics_187 = new cjs.Graphics().p("AmKCxIAAlhIMVAAIAAFhg");
	var mask_7_graphics_188 = new cjs.Graphics().p("AmVCxIAAlhIMrAAIAAFhg");
	var mask_7_graphics_189 = new cjs.Graphics().p("AmhCxIAAlhINDAAIAAFhg");
	var mask_7_graphics_190 = new cjs.Graphics().p("Am/CxIAAlhIN/AAIAAFhg");

	this.timeline.addTween(cjs.Tween.get(mask_7).to({graphics:null,x:0,y:0}).wait(169).to({graphics:mask_7_graphics_169,x:252.9,y:52.5}).wait(1).to({graphics:mask_7_graphics_170,x:502.1,y:87.4}).wait(1).to({graphics:mask_7_graphics_171,x:499.1,y:87.4}).wait(1).to({graphics:mask_7_graphics_172,x:496.1,y:87.4}).wait(1).to({graphics:mask_7_graphics_173,x:493.1,y:87.4}).wait(1).to({graphics:mask_7_graphics_174,x:490,y:87.4}).wait(1).to({graphics:mask_7_graphics_175,x:487,y:87.4}).wait(1).to({graphics:mask_7_graphics_176,x:484,y:87.4}).wait(1).to({graphics:mask_7_graphics_177,x:481,y:87.4}).wait(1).to({graphics:mask_7_graphics_178,x:477.9,y:87.4}).wait(1).to({graphics:mask_7_graphics_179,x:474.9,y:87.4}).wait(1).to({graphics:mask_7_graphics_180,x:473.7,y:87.4}).wait(1).to({graphics:mask_7_graphics_181,x:472.5,y:87.4}).wait(1).to({graphics:mask_7_graphics_182,x:471.3,y:87.4}).wait(1).to({graphics:mask_7_graphics_183,x:470,y:87.4}).wait(1).to({graphics:mask_7_graphics_184,x:468.9,y:87.4}).wait(1).to({graphics:mask_7_graphics_185,x:467.6,y:87.4}).wait(1).to({graphics:mask_7_graphics_186,x:466.4,y:87.4}).wait(1).to({graphics:mask_7_graphics_187,x:465.2,y:87.4}).wait(1).to({graphics:mask_7_graphics_188,x:464,y:87.4}).wait(1).to({graphics:mask_7_graphics_189,x:462.8,y:87.4}).wait(1).to({graphics:mask_7_graphics_190,x:459.8,y:87.4}).wait(169));

	// mc1r
	this.mc1r = new lib.mc1r();
	this.mc1r.name = "mc1r";
	this.mc1r.parent = this;
	this.mc1r.setTransform(459.6,86.9,1,1,0,0,0,43.7,13.5);
	this.mc1r._off = true;

	var maskedShapeInstanceList = [this.mc1r];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_7;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1r).wait(169).to({_off:false},0).wait(190));

	// Layer_42 (mask)
	var mask_8 = new cjs.Shape();
	mask_8._off = true;
	var mask_8_graphics_149 = new cjs.Graphics().p("AgGCUIAAknIANAAIAAEng");
	var mask_8_graphics_150 = new cjs.Graphics().p("AgaCUIAAknIA1AAIAAEng");
	var mask_8_graphics_151 = new cjs.Graphics().p("AgtCUIAAknIBbAAIAAEng");
	var mask_8_graphics_152 = new cjs.Graphics().p("AhBCUIAAknICDAAIAAEng");
	var mask_8_graphics_153 = new cjs.Graphics().p("AhUCUIAAknICpAAIAAEng");
	var mask_8_graphics_154 = new cjs.Graphics().p("AhoCUIAAknIDRAAIAAEng");
	var mask_8_graphics_155 = new cjs.Graphics().p("Ah8CUIAAknID5AAIAAEng");
	var mask_8_graphics_156 = new cjs.Graphics().p("AiPCUIAAknIEfAAIAAEng");
	var mask_8_graphics_157 = new cjs.Graphics().p("AijCUIAAknIFHAAIAAEng");
	var mask_8_graphics_158 = new cjs.Graphics().p("Ai2CUIAAknIFuAAIAAEng");
	var mask_8_graphics_159 = new cjs.Graphics().p("AjKCUIAAknIGVAAIAAEng");
	var mask_8_graphics_160 = new cjs.Graphics().p("AjeCUIAAknIG9AAIAAEng");
	var mask_8_graphics_161 = new cjs.Graphics().p("AjxCUIAAknIHjAAIAAEng");
	var mask_8_graphics_162 = new cjs.Graphics().p("AkFCUIAAknIILAAIAAEng");
	var mask_8_graphics_163 = new cjs.Graphics().p("AkYCUIAAknIIxAAIAAEng");
	var mask_8_graphics_164 = new cjs.Graphics().p("AksCUIAAknIJZAAIAAEng");
	var mask_8_graphics_165 = new cjs.Graphics().p("AlACUIAAknIKBAAIAAEng");
	var mask_8_graphics_166 = new cjs.Graphics().p("AlTCUIAAknIKnAAIAAEng");
	var mask_8_graphics_167 = new cjs.Graphics().p("AlnCUIAAknILPAAIAAEng");
	var mask_8_graphics_168 = new cjs.Graphics().p("Al6CUIAAknIL1AAIAAEng");
	var mask_8_graphics_169 = new cjs.Graphics().p("AmOCUIAAknIMdAAIAAEng");

	this.timeline.addTween(cjs.Tween.get(mask_8).to({graphics:null,x:0,y:0}).wait(149).to({graphics:mask_8_graphics_149,x:424.4,y:80.6}).wait(1).to({graphics:mask_8_graphics_150,x:426.4,y:80.6}).wait(1).to({graphics:mask_8_graphics_151,x:428.5,y:80.6}).wait(1).to({graphics:mask_8_graphics_152,x:430.5,y:80.6}).wait(1).to({graphics:mask_8_graphics_153,x:432.5,y:80.6}).wait(1).to({graphics:mask_8_graphics_154,x:434.6,y:80.6}).wait(1).to({graphics:mask_8_graphics_155,x:436.6,y:80.6}).wait(1).to({graphics:mask_8_graphics_156,x:438.6,y:80.6}).wait(1).to({graphics:mask_8_graphics_157,x:440.7,y:80.6}).wait(1).to({graphics:mask_8_graphics_158,x:442.7,y:80.6}).wait(1).to({graphics:mask_8_graphics_159,x:444.7,y:80.6}).wait(1).to({graphics:mask_8_graphics_160,x:446.7,y:80.6}).wait(1).to({graphics:mask_8_graphics_161,x:448.8,y:80.6}).wait(1).to({graphics:mask_8_graphics_162,x:450.8,y:80.6}).wait(1).to({graphics:mask_8_graphics_163,x:452.9,y:80.6}).wait(1).to({graphics:mask_8_graphics_164,x:454.9,y:80.6}).wait(1).to({graphics:mask_8_graphics_165,x:456.9,y:80.6}).wait(1).to({graphics:mask_8_graphics_166,x:458.9,y:80.6}).wait(1).to({graphics:mask_8_graphics_167,x:461,y:80.6}).wait(1).to({graphics:mask_8_graphics_168,x:463,y:80.6}).wait(1).to({graphics:mask_8_graphics_169,x:465,y:80.6}).wait(190));

	// mc1q
	this.mc1q = new lib.mc1q();
	this.mc1q.name = "mc1q";
	this.mc1q.parent = this;
	this.mc1q.setTransform(466.3,82.5,1,1,0,0,0,37.7,11.8);
	this.mc1q._off = true;

	var maskedShapeInstanceList = [this.mc1q];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_8;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1q).wait(149).to({_off:false},0).wait(210));

	// Layer_41 (mask)
	var mask_9 = new cjs.Shape();
	mask_9._off = true;
	var mask_9_graphics_139 = new cjs.Graphics().p("AgMA0IAAhnIAZAAIAABng");
	var mask_9_graphics_140 = new cjs.Graphics().p("AgiA0IAAhnIBEAAIAABng");
	var mask_9_graphics_141 = new cjs.Graphics().p("Ag3A0IAAhnIBvAAIAABng");
	var mask_9_graphics_142 = new cjs.Graphics().p("AhNA0IAAhnICbAAIAABng");
	var mask_9_graphics_143 = new cjs.Graphics().p("AhiA0IAAhnIDFAAIAABng");
	var mask_9_graphics_144 = new cjs.Graphics().p("Ah3A0IAAhnIDvAAIAABng");
	var mask_9_graphics_145 = new cjs.Graphics().p("AiNA0IAAhnIEbAAIAABng");
	var mask_9_graphics_146 = new cjs.Graphics().p("AiiA0IAAhnIFFAAIAABng");
	var mask_9_graphics_147 = new cjs.Graphics().p("Ai4A0IAAhnIFxAAIAABng");
	var mask_9_graphics_148 = new cjs.Graphics().p("AjNA0IAAhnIGbAAIAABng");
	var mask_9_graphics_149 = new cjs.Graphics().p("AjjA0IAAhnIHHAAIAABng");

	this.timeline.addTween(cjs.Tween.get(mask_9).to({graphics:null,x:0,y:0}).wait(139).to({graphics:mask_9_graphics_139,x:368.1,y:71.9}).wait(1).to({graphics:mask_9_graphics_140,x:370.5,y:71.9}).wait(1).to({graphics:mask_9_graphics_141,x:372.9,y:71.9}).wait(1).to({graphics:mask_9_graphics_142,x:375.4,y:71.9}).wait(1).to({graphics:mask_9_graphics_143,x:377.8,y:71.9}).wait(1).to({graphics:mask_9_graphics_144,x:380.2,y:71.9}).wait(1).to({graphics:mask_9_graphics_145,x:382.6,y:71.9}).wait(1).to({graphics:mask_9_graphics_146,x:385,y:71.9}).wait(1).to({graphics:mask_9_graphics_147,x:387.4,y:71.9}).wait(1).to({graphics:mask_9_graphics_148,x:389.8,y:71.9}).wait(1).to({graphics:mask_9_graphics_149,x:392.2,y:71.9}).wait(210));

	// mc1p
	this.mc1p = new lib.mc1p();
	this.mc1p.name = "mc1p";
	this.mc1p.parent = this;
	this.mc1p.setTransform(392.8,70.2,1,1,0,0,0,21.2,3.5);
	this.mc1p._off = true;

	var maskedShapeInstanceList = [this.mc1p];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_9;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1p).wait(139).to({_off:false},0).wait(220));

	// Layer_40 (mask)
	var mask_10 = new cjs.Shape();
	mask_10._off = true;
	var mask_10_graphics_129 = new cjs.Graphics().p("AgIBMIAAiXIARAAIAACXg");
	var mask_10_graphics_130 = new cjs.Graphics().p("AgaBMIAAiXIA1AAIAACXg");
	var mask_10_graphics_131 = new cjs.Graphics().p("AgsBMIAAiXIBZAAIAACXg");
	var mask_10_graphics_132 = new cjs.Graphics().p("Ag+BMIAAiXIB9AAIAACXg");
	var mask_10_graphics_133 = new cjs.Graphics().p("AhRBMIAAiXICjAAIAACXg");
	var mask_10_graphics_134 = new cjs.Graphics().p("AhjBMIAAiXIDHAAIAACXg");
	var mask_10_graphics_135 = new cjs.Graphics().p("Ah1BMIAAiXIDrAAIAACXg");
	var mask_10_graphics_136 = new cjs.Graphics().p("AiHBMIAAiXIEPAAIAACXg");
	var mask_10_graphics_137 = new cjs.Graphics().p("AiZBMIAAiXIEzAAIAACXg");
	var mask_10_graphics_138 = new cjs.Graphics().p("AisBMIAAiXIFZAAIAACXg");
	var mask_10_graphics_139 = new cjs.Graphics().p("Ai+BMIAAiXIF9AAIAACXg");

	this.timeline.addTween(cjs.Tween.get(mask_10).to({graphics:null,x:0,y:0}).wait(129).to({graphics:mask_10_graphics_129,x:316.3,y:126.4}).wait(1).to({graphics:mask_10_graphics_130,x:318.3,y:126.4}).wait(1).to({graphics:mask_10_graphics_131,x:320.3,y:126.4}).wait(1).to({graphics:mask_10_graphics_132,x:322.3,y:126.4}).wait(1).to({graphics:mask_10_graphics_133,x:324.3,y:126.4}).wait(1).to({graphics:mask_10_graphics_134,x:326.3,y:126.4}).wait(1).to({graphics:mask_10_graphics_135,x:328.3,y:126.4}).wait(1).to({graphics:mask_10_graphics_136,x:330.3,y:126.4}).wait(1).to({graphics:mask_10_graphics_137,x:332.3,y:126.4}).wait(1).to({graphics:mask_10_graphics_138,x:334.3,y:126.4}).wait(1).to({graphics:mask_10_graphics_139,x:336.3,y:126.4}).wait(220));

	// mc1o
	this.mc1o = new lib.mc1o();
	this.mc1o.name = "mc1o";
	this.mc1o.parent = this;
	this.mc1o.setTransform(335.9,124.6,1,1,0,0,0,16.7,2.8);
	this.mc1o._off = true;

	var maskedShapeInstanceList = [this.mc1o];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_10;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1o).wait(129).to({_off:false},0).wait(230));

	// Layer_39 (mask)
	var mask_11 = new cjs.Shape();
	mask_11._off = true;
	var mask_11_graphics_119 = new cjs.Graphics().p("AgHCiIAAlDIAQAAIAAFDg");
	var mask_11_graphics_120 = new cjs.Graphics().p("AgeCiIAAlDIA9AAIAAFDg");
	var mask_11_graphics_121 = new cjs.Graphics().p("Ag0CiIAAlDIBpAAIAAFDg");
	var mask_11_graphics_122 = new cjs.Graphics().p("AhLCiIAAlDICXAAIAAFDg");
	var mask_11_graphics_123 = new cjs.Graphics().p("AhiCiIAAlDIDEAAIAAFDg");
	var mask_11_graphics_124 = new cjs.Graphics().p("Ah4CiIAAlDIDxAAIAAFDg");
	var mask_11_graphics_125 = new cjs.Graphics().p("AiPCiIAAlDIEfAAIAAFDg");
	var mask_11_graphics_126 = new cjs.Graphics().p("AilCiIAAlDIFLAAIAAFDg");
	var mask_11_graphics_127 = new cjs.Graphics().p("Ai8CiIAAlDIF5AAIAAFDg");
	var mask_11_graphics_128 = new cjs.Graphics().p("AjSCiIAAlDIGlAAIAAFDg");
	var mask_11_graphics_129 = new cjs.Graphics().p("AjpCiIAAlDIHTAAIAAFDg");

	this.timeline.addTween(cjs.Tween.get(mask_11).to({graphics:null,x:0,y:0}).wait(119).to({graphics:mask_11_graphics_119,x:308.4,y:90.2}).wait(1).to({graphics:mask_11_graphics_120,x:310.8,y:90.2}).wait(1).to({graphics:mask_11_graphics_121,x:313.2,y:90.2}).wait(1).to({graphics:mask_11_graphics_122,x:315.7,y:90.2}).wait(1).to({graphics:mask_11_graphics_123,x:318.1,y:90.2}).wait(1).to({graphics:mask_11_graphics_124,x:320.5,y:90.2}).wait(1).to({graphics:mask_11_graphics_125,x:322.9,y:90.2}).wait(1).to({graphics:mask_11_graphics_126,x:325.3,y:90.2}).wait(1).to({graphics:mask_11_graphics_127,x:327.8,y:90.2}).wait(1).to({graphics:mask_11_graphics_128,x:330.2,y:90.2}).wait(1).to({graphics:mask_11_graphics_129,x:332.6,y:90.2}).wait(230));

	// mc1n
	this.mc1n = new lib.mc1n();
	this.mc1n.name = "mc1n";
	this.mc1n.parent = this;
	this.mc1n.setTransform(333.1,90.9,1,1,0,0,0,21.4,12.1);
	this.mc1n._off = true;

	var maskedShapeInstanceList = [this.mc1n];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_11;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1n).wait(119).to({_off:false},0).wait(240));

	// Layer_38 (mask)
	var mask_12 = new cjs.Shape();
	mask_12._off = true;
	var mask_12_graphics_109 = new cjs.Graphics().p("AgIBrIAAjVIARAAIAADVg");
	var mask_12_graphics_110 = new cjs.Graphics().p("AghBrIAAjVIBCAAIAADVg");
	var mask_12_graphics_111 = new cjs.Graphics().p("Ag5BrIAAjVIBzAAIAADVg");
	var mask_12_graphics_112 = new cjs.Graphics().p("AhRBrIAAjVICjAAIAADVg");
	var mask_12_graphics_113 = new cjs.Graphics().p("AhqBrIAAjVIDVAAIAADVg");
	var mask_12_graphics_114 = new cjs.Graphics().p("AiDBrIAAjVIEHAAIAADVg");
	var mask_12_graphics_115 = new cjs.Graphics().p("AibBrIAAjVIE3AAIAADVg");
	var mask_12_graphics_116 = new cjs.Graphics().p("Ai0BrIAAjVIFoAAIAADVg");
	var mask_12_graphics_117 = new cjs.Graphics().p("AjMBrIAAjVIGZAAIAADVg");
	var mask_12_graphics_118 = new cjs.Graphics().p("AjlBrIAAjVIHKAAIAADVg");
	var mask_12_graphics_119 = new cjs.Graphics().p("Aj9BrIAAjVIH7AAIAADVg");

	this.timeline.addTween(cjs.Tween.get(mask_12).to({graphics:null,x:0,y:0}).wait(109).to({graphics:mask_12_graphics_109,x:246.9,y:122.6}).wait(1).to({graphics:mask_12_graphics_110,x:249.5,y:122.6}).wait(1).to({graphics:mask_12_graphics_111,x:252.1,y:122.6}).wait(1).to({graphics:mask_12_graphics_112,x:254.8,y:122.6}).wait(1).to({graphics:mask_12_graphics_113,x:257.4,y:122.6}).wait(1).to({graphics:mask_12_graphics_114,x:260.1,y:122.6}).wait(1).to({graphics:mask_12_graphics_115,x:262.7,y:122.6}).wait(1).to({graphics:mask_12_graphics_116,x:265.3,y:122.6}).wait(1).to({graphics:mask_12_graphics_117,x:268,y:122.6}).wait(1).to({graphics:mask_12_graphics_118,x:270.6,y:122.6}).wait(1).to({graphics:mask_12_graphics_119,x:273.2,y:122.6}).wait(240));

	// mc1m
	this.mc1m = new lib.mc1m();
	this.mc1m.name = "mc1m";
	this.mc1m.parent = this;
	this.mc1m.setTransform(272,122,1,1,0,0,0,22.3,4.2);
	this.mc1m._off = true;

	var maskedShapeInstanceList = [this.mc1m];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_12;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1m).wait(109).to({_off:false},0).wait(250));

	// Layer_37 (mask)
	var mask_13 = new cjs.Shape();
	mask_13._off = true;
	var mask_13_graphics_99 = new cjs.Graphics().p("AgGBuIAAjbIANAAIAADbg");
	var mask_13_graphics_100 = new cjs.Graphics().p("AgfBuIAAjbIA/AAIAADbg");
	var mask_13_graphics_101 = new cjs.Graphics().p("Ag4BuIAAjbIBxAAIAADbg");
	var mask_13_graphics_102 = new cjs.Graphics().p("AhRBuIAAjbICjAAIAADbg");
	var mask_13_graphics_103 = new cjs.Graphics().p("AhqBuIAAjbIDUAAIAADbg");
	var mask_13_graphics_104 = new cjs.Graphics().p("AiCBuIAAjbIEFAAIAADbg");
	var mask_13_graphics_105 = new cjs.Graphics().p("AicBuIAAjbIE5AAIAADbg");
	var mask_13_graphics_106 = new cjs.Graphics().p("Ai0BuIAAjbIFpAAIAADbg");
	var mask_13_graphics_107 = new cjs.Graphics().p("AjNBuIAAjbIGbAAIAADbg");
	var mask_13_graphics_108 = new cjs.Graphics().p("AjmBuIAAjbIHNAAIAADbg");
	var mask_13_graphics_109 = new cjs.Graphics().p("Aj/BuIAAjbIH/AAIAADbg");

	this.timeline.addTween(cjs.Tween.get(mask_13).to({graphics:null,x:0,y:0}).wait(99).to({graphics:mask_13_graphics_99,x:181.8,y:109.8}).wait(1).to({graphics:mask_13_graphics_100,x:184.4,y:109.8}).wait(1).to({graphics:mask_13_graphics_101,x:187,y:109.8}).wait(1).to({graphics:mask_13_graphics_102,x:189.7,y:109.8}).wait(1).to({graphics:mask_13_graphics_103,x:192.3,y:109.8}).wait(1).to({graphics:mask_13_graphics_104,x:195,y:109.8}).wait(1).to({graphics:mask_13_graphics_105,x:197.6,y:109.8}).wait(1).to({graphics:mask_13_graphics_106,x:200.2,y:109.8}).wait(1).to({graphics:mask_13_graphics_107,x:202.8,y:109.8}).wait(1).to({graphics:mask_13_graphics_108,x:205.5,y:109.8}).wait(1).to({graphics:mask_13_graphics_109,x:208.1,y:109.8}).wait(250));

	// mc1l
	this.mc1l = new lib.mc1l();
	this.mc1l.name = "mc1l";
	this.mc1l.parent = this;
	this.mc1l.setTransform(207.7,109.5,1,1,0,0,0,23.3,6.2);
	this.mc1l._off = true;

	var maskedShapeInstanceList = [this.mc1l];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_13;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1l).wait(99).to({_off:false},0).wait(260));

	// Layer_36 (mask)
	var mask_14 = new cjs.Shape();
	mask_14._off = true;
	var mask_14_graphics_89 = new cjs.Graphics().p("AgKBOIAAibIAVAAIAACbg");
	var mask_14_graphics_90 = new cjs.Graphics().p("AgqBOIAAibIBVAAIAACbg");
	var mask_14_graphics_91 = new cjs.Graphics().p("AhKBOIAAibICVAAIAACbg");
	var mask_14_graphics_92 = new cjs.Graphics().p("AhrBOIAAibIDWAAIAACbg");
	var mask_14_graphics_93 = new cjs.Graphics().p("AiKBOIAAibIEVAAIAACbg");
	var mask_14_graphics_94 = new cjs.Graphics().p("AirBOIAAibIFXAAIAACbg");
	var mask_14_graphics_95 = new cjs.Graphics().p("AjLBOIAAibIGXAAIAACbg");
	var mask_14_graphics_96 = new cjs.Graphics().p("AjrBOIAAibIHXAAIAACbg");
	var mask_14_graphics_97 = new cjs.Graphics().p("AkMBOIAAibIIYAAIAACbg");
	var mask_14_graphics_98 = new cjs.Graphics().p("AksBOIAAibIJZAAIAACbg");
	var mask_14_graphics_99 = new cjs.Graphics().p("AlMBOIAAibIKZAAIAACbg");

	this.timeline.addTween(cjs.Tween.get(mask_14).to({graphics:null,x:0,y:0}).wait(89).to({graphics:mask_14_graphics_89,x:206.8,y:94.5}).wait(1).to({graphics:mask_14_graphics_90,x:210.2,y:94.5}).wait(1).to({graphics:mask_14_graphics_91,x:213.6,y:94.5}).wait(1).to({graphics:mask_14_graphics_92,x:217.1,y:94.5}).wait(1).to({graphics:mask_14_graphics_93,x:220.5,y:94.5}).wait(1).to({graphics:mask_14_graphics_94,x:224,y:94.5}).wait(1).to({graphics:mask_14_graphics_95,x:227.4,y:94.5}).wait(1).to({graphics:mask_14_graphics_96,x:230.8,y:94.5}).wait(1).to({graphics:mask_14_graphics_97,x:234.3,y:94.5}).wait(1).to({graphics:mask_14_graphics_98,x:237.7,y:94.5}).wait(1).to({graphics:mask_14_graphics_99,x:241.1,y:94.5}).wait(260));

	// mc1k
	this.mc1k = new lib.mc1k();
	this.mc1k.name = "mc1k";
	this.mc1k.parent = this;
	this.mc1k.setTransform(241.3,94.4,1,1,0,0,0,32.1,3.4);
	this.mc1k._off = true;

	var maskedShapeInstanceList = [this.mc1k];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_14;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1k).wait(89).to({_off:false},0).wait(270));

	// Layer_35 (mask)
	var mask_15 = new cjs.Shape();
	mask_15._off = true;
	var mask_15_graphics_79 = new cjs.Graphics().p("AgIBgIAAi/IARAAIAAC/g");
	var mask_15_graphics_80 = new cjs.Graphics().p("AgmBgIAAi/IBNAAIAAC/g");
	var mask_15_graphics_81 = new cjs.Graphics().p("AhFBgIAAi/ICLAAIAAC/g");
	var mask_15_graphics_82 = new cjs.Graphics().p("AhjBgIAAi/IDIAAIAAC/g");
	var mask_15_graphics_83 = new cjs.Graphics().p("AiCBgIAAi/IEFAAIAAC/g");
	var mask_15_graphics_84 = new cjs.Graphics().p("AihBgIAAi/IFDAAIAAC/g");
	var mask_15_graphics_85 = new cjs.Graphics().p("Ai/BgIAAi/IF/AAIAAC/g");
	var mask_15_graphics_86 = new cjs.Graphics().p("AjeBgIAAi/IG9AAIAAC/g");
	var mask_15_graphics_87 = new cjs.Graphics().p("Aj8BgIAAi/IH5AAIAAC/g");
	var mask_15_graphics_88 = new cjs.Graphics().p("AkbBgIAAi/II3AAIAAC/g");
	var mask_15_graphics_89 = new cjs.Graphics().p("Ak5BgIAAi/IJzAAIAAC/g");

	this.timeline.addTween(cjs.Tween.get(mask_15).to({graphics:null,x:0,y:0}).wait(79).to({graphics:mask_15_graphics_79,x:128.3,y:98.5}).wait(1).to({graphics:mask_15_graphics_80,x:131.5,y:98.5}).wait(1).to({graphics:mask_15_graphics_81,x:134.8,y:98.5}).wait(1).to({graphics:mask_15_graphics_82,x:138,y:98.5}).wait(1).to({graphics:mask_15_graphics_83,x:141.2,y:98.5}).wait(1).to({graphics:mask_15_graphics_84,x:144.5,y:98.5}).wait(1).to({graphics:mask_15_graphics_85,x:147.7,y:98.5}).wait(1).to({graphics:mask_15_graphics_86,x:150.9,y:98.5}).wait(1).to({graphics:mask_15_graphics_87,x:154.2,y:98.5}).wait(1).to({graphics:mask_15_graphics_88,x:157.4,y:98.5}).wait(1).to({graphics:mask_15_graphics_89,x:160.7,y:98.5}).wait(270));

	// mc1j
	this.mc1j = new lib.mc1j();
	this.mc1j.name = "mc1j";
	this.mc1j.parent = this;
	this.mc1j.setTransform(159.8,97.4,1,1,0,0,0,28.3,4.4);
	this.mc1j._off = true;

	var maskedShapeInstanceList = [this.mc1j];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_15;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1j).wait(79).to({_off:false},0).wait(280));

	// Layer_34 (mask)
	var mask_16 = new cjs.Shape();
	mask_16._off = true;
	var mask_16_graphics_69 = new cjs.Graphics().p("AgGAHIAAgNIANAAIAAANg");
	var mask_16_graphics_70 = new cjs.Graphics().p("AgSAdIAAg5IAlAAIAAA5g");
	var mask_16_graphics_71 = new cjs.Graphics().p("AgfAyIAAhjIA/AAIAABjg");
	var mask_16_graphics_72 = new cjs.Graphics().p("AgsBIIAAiPIBZAAIAACPg");
	var mask_16_graphics_73 = new cjs.Graphics().p("Ag4BdIAAi5IByAAIAAC5g");
	var mask_16_graphics_74 = new cjs.Graphics().p("AhFBzIAAjlICLAAIAADlg");
	var mask_16_graphics_75 = new cjs.Graphics().p("AhSCJIAAkRIClAAIAAERg");
	var mask_16_graphics_76 = new cjs.Graphics().p("AheCeIAAk7IC9AAIAAE7g");
	var mask_16_graphics_77 = new cjs.Graphics().p("AhrC0IAAlnIDXAAIAAFng");
	var mask_16_graphics_78 = new cjs.Graphics().p("Ah4DJIAAmRIDxAAIAAGRg");
	var mask_16_graphics_79 = new cjs.Graphics().p("AiEDfIAAm9IEJAAIAAG9g");

	this.timeline.addTween(cjs.Tween.get(mask_16).to({graphics:null,x:0,y:0}).wait(69).to({graphics:mask_16_graphics_69,x:91,y:49}).wait(1).to({graphics:mask_16_graphics_70,x:89.6,y:51.2}).wait(1).to({graphics:mask_16_graphics_71,x:88.2,y:53.3}).wait(1).to({graphics:mask_16_graphics_72,x:86.8,y:55.5}).wait(1).to({graphics:mask_16_graphics_73,x:85.4,y:57.7}).wait(1).to({graphics:mask_16_graphics_74,x:84,y:59.8}).wait(1).to({graphics:mask_16_graphics_75,x:82.6,y:62}).wait(1).to({graphics:mask_16_graphics_76,x:81.2,y:64.1}).wait(1).to({graphics:mask_16_graphics_77,x:79.8,y:66.3}).wait(1).to({graphics:mask_16_graphics_78,x:78.4,y:68.5}).wait(1).to({graphics:mask_16_graphics_79,x:77,y:70.6}).wait(280));

	// mc1h
	this.mc1h = new lib.mc1h();
	this.mc1h.name = "mc1h";
	this.mc1h.parent = this;
	this.mc1h.setTransform(76.7,70.4,1,1,0,0,0,12.4,17.2);
	this.mc1h._off = true;

	var maskedShapeInstanceList = [this.mc1h];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_16;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1h).wait(69).to({_off:false},0).wait(290));

	// Layer_33 (mask)
	var mask_17 = new cjs.Shape();
	mask_17._off = true;
	var mask_17_graphics_59 = new cjs.Graphics().p("AgGAQIAAgfIANAAIAAAfg");
	var mask_17_graphics_60 = new cjs.Graphics().p("AgXAbIAAg2IAvAAIAAA2g");
	var mask_17_graphics_61 = new cjs.Graphics().p("AgnAnIAAhOIBQAAIAABOg");
	var mask_17_graphics_62 = new cjs.Graphics().p("Ag4A0IAAhnIBxAAIAABng");
	var mask_17_graphics_63 = new cjs.Graphics().p("AhJA/IAAh+ICTAAIAAB+g");
	var mask_17_graphics_64 = new cjs.Graphics().p("AhaBMIAAiXIC0AAIAACXg");
	var mask_17_graphics_65 = new cjs.Graphics().p("AhqBYIAAivIDVAAIAACvg");
	var mask_17_graphics_66 = new cjs.Graphics().p("Ah7BkIAAjHID3AAIAADHg");
	var mask_17_graphics_67 = new cjs.Graphics().p("AiLBwIAAjfIEXAAIAADfg");
	var mask_17_graphics_68 = new cjs.Graphics().p("AicB8IAAj3IE5AAIAAD3g");
	var mask_17_graphics_69 = new cjs.Graphics().p("AitCIIAAkPIFbAAIAAEPg");

	this.timeline.addTween(cjs.Tween.get(mask_17).to({graphics:null,x:0,y:0}).wait(59).to({graphics:mask_17_graphics_59,x:133.3,y:24.8}).wait(1).to({graphics:mask_17_graphics_60,x:131.5,y:26}).wait(1).to({graphics:mask_17_graphics_61,x:129.7,y:27.2}).wait(1).to({graphics:mask_17_graphics_62,x:127.9,y:28.4}).wait(1).to({graphics:mask_17_graphics_63,x:126,y:29.6}).wait(1).to({graphics:mask_17_graphics_64,x:124.3,y:30.8}).wait(1).to({graphics:mask_17_graphics_65,x:122.5,y:32}).wait(1).to({graphics:mask_17_graphics_66,x:120.6,y:33.2}).wait(1).to({graphics:mask_17_graphics_67,x:118.8,y:34.4}).wait(1).to({graphics:mask_17_graphics_68,x:117,y:35.6}).wait(1).to({graphics:mask_17_graphics_69,x:115.2,y:36.8}).wait(290));

	// mc1g
	this.mc1g = new lib.mc1g();
	this.mc1g.name = "mc1g";
	this.mc1g.parent = this;
	this.mc1g.setTransform(114.4,36.7,1,1,0,0,0,16.4,8.9);
	this.mc1g._off = true;

	var maskedShapeInstanceList = [this.mc1g];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_17;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1g).wait(59).to({_off:false},0).wait(300));

	// Layer_32 (mask)
	var mask_18 = new cjs.Shape();
	mask_18._off = true;
	var mask_18_graphics_49 = new cjs.Graphics().p("AgIAmIAAhLIAQAAIAABLg");
	var mask_18_graphics_50 = new cjs.Graphics().p("AgdA0IAAhnIA7AAIAABng");
	var mask_18_graphics_51 = new cjs.Graphics().p("AgyBBIAAiBIBlAAIAACBg");
	var mask_18_graphics_52 = new cjs.Graphics().p("AhHBOIAAibICPAAIAACbg");
	var mask_18_graphics_53 = new cjs.Graphics().p("AhcBbIAAi1IC5AAIAAC1g");
	var mask_18_graphics_54 = new cjs.Graphics().p("AhxBoIAAjPIDjAAIAADPg");
	var mask_18_graphics_55 = new cjs.Graphics().p("AiGB2IAAjqIENAAIAADqg");
	var mask_18_graphics_56 = new cjs.Graphics().p("AibCDIAAkFIE3AAIAAEFg");
	var mask_18_graphics_57 = new cjs.Graphics().p("AixCQIAAkfIFjAAIAAEfg");
	var mask_18_graphics_58 = new cjs.Graphics().p("AjGCdIAAk5IGNAAIAAE5g");
	var mask_18_graphics_59 = new cjs.Graphics().p("AjbCrIAAlUIG3AAIAAFUg");

	this.timeline.addTween(cjs.Tween.get(mask_18).to({graphics:null,x:0,y:0}).wait(49).to({graphics:mask_18_graphics_49,x:185.7,y:-1.9}).wait(1).to({graphics:mask_18_graphics_50,x:183.4,y:-0.6}).wait(1).to({graphics:mask_18_graphics_51,x:181.1,y:0.7}).wait(1).to({graphics:mask_18_graphics_52,x:178.8,y:2.1}).wait(1).to({graphics:mask_18_graphics_53,x:176.5,y:3.4}).wait(1).to({graphics:mask_18_graphics_54,x:174.3,y:4.7}).wait(1).to({graphics:mask_18_graphics_55,x:172,y:6.1}).wait(1).to({graphics:mask_18_graphics_56,x:169.7,y:7.4}).wait(1).to({graphics:mask_18_graphics_57,x:167.4,y:8.7}).wait(1).to({graphics:mask_18_graphics_58,x:165.1,y:10}).wait(1).to({graphics:mask_18_graphics_59,x:162.9,y:11.4}).wait(300));

	// mc1f
	this.mc1f = new lib.mc1f();
	this.mc1f.name = "mc1f";
	this.mc1f.parent = this;
	this.mc1f.setTransform(163,11.7,1,1,0,0,0,20.2,11.7);
	this.mc1f._off = true;

	var maskedShapeInstanceList = [this.mc1f];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_18;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1f).wait(49).to({_off:false},0).wait(310));

	// Layer_31 (mask)
	var mask_19 = new cjs.Shape();
	mask_19._off = true;
	var mask_19_graphics_39 = new cjs.Graphics().p("Ag0AaIAAgzIBpAAIAAAzg");
	var mask_19_graphics_40 = new cjs.Graphics().p("Ag7AsIAAhWIB3AAIAABWg");
	var mask_19_graphics_41 = new cjs.Graphics().p("AhCA9IAAh5ICFAAIAAB5g");
	var mask_19_graphics_42 = new cjs.Graphics().p("AhIBPIAAicICRAAIAACcg");
	var mask_19_graphics_43 = new cjs.Graphics().p("AhPBgIAAi/ICfAAIAAC/g");
	var mask_19_graphics_44 = new cjs.Graphics().p("AhWByIAAjiICtAAIAADig");
	var mask_19_graphics_45 = new cjs.Graphics().p("AhcCDIAAkFIC5AAIAAEFg");
	var mask_19_graphics_46 = new cjs.Graphics().p("AhjCUIAAkoIDHAAIAAEog");
	var mask_19_graphics_47 = new cjs.Graphics().p("AhqCmIAAlLIDVAAIAAFLg");
	var mask_19_graphics_48 = new cjs.Graphics().p("AhxC4IAAluIDiAAIAAFug");
	var mask_19_graphics_49 = new cjs.Graphics().p("Ah3DJIAAmRIDvAAIAAGRg");

	this.timeline.addTween(cjs.Tween.get(mask_19).to({graphics:null,x:0,y:0}).wait(39).to({graphics:mask_19_graphics_39,x:63,y:92.1}).wait(1).to({graphics:mask_19_graphics_40,x:62.4,y:89.9}).wait(1).to({graphics:mask_19_graphics_41,x:61.7,y:87.6}).wait(1).to({graphics:mask_19_graphics_42,x:61,y:85.3}).wait(1).to({graphics:mask_19_graphics_43,x:60.4,y:83.1}).wait(1).to({graphics:mask_19_graphics_44,x:59.7,y:80.8}).wait(1).to({graphics:mask_19_graphics_45,x:59,y:78.5}).wait(1).to({graphics:mask_19_graphics_46,x:58.3,y:76.3}).wait(1).to({graphics:mask_19_graphics_47,x:57.7,y:74}).wait(1).to({graphics:mask_19_graphics_48,x:57,y:71.7}).wait(1).to({graphics:mask_19_graphics_49,x:56.3,y:69.4}).wait(310));

	// mc1e
	this.mc1e = new lib.mc1e();
	this.mc1e.name = "mc1e";
	this.mc1e.parent = this;
	this.mc1e.setTransform(55.7,70.1,1,1,0,0,0,7.4,18.7);
	this.mc1e._off = true;

	var maskedShapeInstanceList = [this.mc1e];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_19;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1e).wait(39).to({_off:false},0).wait(320));

	// Layer_30 (mask)
	var mask_20 = new cjs.Shape();
	mask_20._off = true;
	var mask_20_graphics_29 = new cjs.Graphics().p("AgXAHIAAgNIAvAAIAAANg");
	var mask_20_graphics_30 = new cjs.Graphics().p("AgjAbIAAg1IBHAAIAAA1g");
	var mask_20_graphics_31 = new cjs.Graphics().p("AgwAvIAAhcIBhAAIAABcg");
	var mask_20_graphics_32 = new cjs.Graphics().p("Ag8BCIAAiDIB5AAIAACDg");
	var mask_20_graphics_33 = new cjs.Graphics().p("AhJBWIAAirICTAAIAACrg");
	var mask_20_graphics_34 = new cjs.Graphics().p("AhWBqIAAjTICsAAIAADTg");
	var mask_20_graphics_35 = new cjs.Graphics().p("AhiB+IAAj6IDFAAIAAD6g");
	var mask_20_graphics_36 = new cjs.Graphics().p("AhvCRIAAkhIDfAAIAAEhg");
	var mask_20_graphics_37 = new cjs.Graphics().p("Ah7ClIAAlJID3AAIAAFJg");
	var mask_20_graphics_38 = new cjs.Graphics().p("AiIC5IAAlxIERAAIAAFxg");
	var mask_20_graphics_39 = new cjs.Graphics().p("AiVDNIAAmZIEqAAIAAGZg");

	this.timeline.addTween(cjs.Tween.get(mask_20).to({graphics:null,x:0,y:0}).wait(29).to({graphics:mask_20_graphics_29,x:29.9,y:59.4}).wait(1).to({graphics:mask_20_graphics_30,x:28.6,y:57.2}).wait(1).to({graphics:mask_20_graphics_31,x:27.4,y:55.1}).wait(1).to({graphics:mask_20_graphics_32,x:26.1,y:53}).wait(1).to({graphics:mask_20_graphics_33,x:24.9,y:50.9}).wait(1).to({graphics:mask_20_graphics_34,x:23.6,y:48.8}).wait(1).to({graphics:mask_20_graphics_35,x:22.3,y:46.7}).wait(1).to({graphics:mask_20_graphics_36,x:21.1,y:44.5}).wait(1).to({graphics:mask_20_graphics_37,x:19.8,y:42.5}).wait(1).to({graphics:mask_20_graphics_38,x:18.6,y:40.3}).wait(1).to({graphics:mask_20_graphics_39,x:17.3,y:38.2}).wait(320));

	// mc1d
	this.mc1d = new lib.mc1d();
	this.mc1d.name = "mc1d";
	this.mc1d.parent = this;
	this.mc1d.setTransform(16.5,38.4,1,1,0,0,0,10.7,17.9);
	this.mc1d._off = true;

	var maskedShapeInstanceList = [this.mc1d];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_20;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1d).wait(29).to({_off:false},0).wait(330));

	// Layer_29 (mask)
	var mask_21 = new cjs.Shape();
	mask_21._off = true;
	var mask_21_graphics_18 = new cjs.Graphics().p("AgOAuIAAhbIAdAAIAABbg");
	var mask_21_graphics_19 = new cjs.Graphics().p("AgZA5IAAhyIA0AAIAAByg");
	var mask_21_graphics_20 = new cjs.Graphics().p("AglBFIAAiJIBLAAIAACJg");
	var mask_21_graphics_21 = new cjs.Graphics().p("AgwBQIAAifIBhAAIAACfg");
	var mask_21_graphics_22 = new cjs.Graphics().p("Ag8BbIAAi1IB5AAIAAC1g");
	var mask_21_graphics_23 = new cjs.Graphics().p("AhHBnIAAjNICPAAIAADNg");
	var mask_21_graphics_24 = new cjs.Graphics().p("AhSByIAAjjIClAAIAADjg");
	var mask_21_graphics_25 = new cjs.Graphics().p("AheB+IAAj7IC8AAIAAD7g");
	var mask_21_graphics_26 = new cjs.Graphics().p("AhpCJIAAkRIDTAAIAAERg");
	var mask_21_graphics_27 = new cjs.Graphics().p("Ah0CUIAAknIDpAAIAAEng");
	var mask_21_graphics_28 = new cjs.Graphics().p("AiACgIAAk/IEBAAIAAE/g");
	var mask_21_graphics_29 = new cjs.Graphics().p("AiLCrIAAlVIEXAAIAAFVg");

	this.timeline.addTween(cjs.Tween.get(mask_21).to({graphics:null,x:0,y:0}).wait(18).to({graphics:mask_21_graphics_18,x:62.2,y:94.9}).wait(1).to({graphics:mask_21_graphics_19,x:61.1,y:93.8}).wait(1).to({graphics:mask_21_graphics_20,x:59.9,y:92.7}).wait(1).to({graphics:mask_21_graphics_21,x:58.8,y:91.5}).wait(1).to({graphics:mask_21_graphics_22,x:57.6,y:90.4}).wait(1).to({graphics:mask_21_graphics_23,x:56.5,y:89.3}).wait(1).to({graphics:mask_21_graphics_24,x:55.3,y:88.1}).wait(1).to({graphics:mask_21_graphics_25,x:54.2,y:87}).wait(1).to({graphics:mask_21_graphics_26,x:53.1,y:85.9}).wait(1).to({graphics:mask_21_graphics_27,x:51.9,y:84.7}).wait(1).to({graphics:mask_21_graphics_28,x:50.8,y:83.6}).wait(1).to({graphics:mask_21_graphics_29,x:49.7,y:82.5}).wait(330));

	// mc1c
	this.mc1c = new lib.mc1c();
	this.mc1c.name = "mc1c";
	this.mc1c.parent = this;
	this.mc1c.setTransform(47.2,76.6,1,1,0,0,0,11.6,11.2);
	this.mc1c._off = true;

	var maskedShapeInstanceList = [this.mc1c];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_21;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1c).wait(18).to({_off:false},0).wait(341));

	// Layer_28 (mask)
	var mask_22 = new cjs.Shape();
	mask_22._off = true;
	var mask_22_graphics_8 = new cjs.Graphics().p("AgNAOIAAgbIAbAAIAAAbg");
	var mask_22_graphics_9 = new cjs.Graphics().p("AgeAeIAAg7IA9AAIAAA7g");
	var mask_22_graphics_10 = new cjs.Graphics().p("AguAuIAAhbIBdAAIAABbg");
	var mask_22_graphics_11 = new cjs.Graphics().p("Ag/A+IAAh7IB/AAIAAB7g");
	var mask_22_graphics_12 = new cjs.Graphics().p("AhQBOIAAibIChAAIAACbg");
	var mask_22_graphics_13 = new cjs.Graphics().p("AhhBeIAAi7IDCAAIAAC7g");
	var mask_22_graphics_14 = new cjs.Graphics().p("AhxBuIAAjbIDjAAIAADbg");
	var mask_22_graphics_15 = new cjs.Graphics().p("AiCB/IAAj8IEFAAIAAD8g");
	var mask_22_graphics_16 = new cjs.Graphics().p("AiSCOIAAkbIElAAIAAEbg");
	var mask_22_graphics_17 = new cjs.Graphics().p("AijCfIAAk9IFHAAIAAE9g");
	var mask_22_graphics_18 = new cjs.Graphics().p("Ai0CuIAAlbIFpAAIAAFbg");

	this.timeline.addTween(cjs.Tween.get(mask_22).to({graphics:null,x:0,y:0}).wait(8).to({graphics:mask_22_graphics_8,x:26.2,y:74.6}).wait(1).to({graphics:mask_22_graphics_9,x:24.5,y:72.7}).wait(1).to({graphics:mask_22_graphics_10,x:22.8,y:70.8}).wait(1).to({graphics:mask_22_graphics_11,x:21.2,y:69}).wait(1).to({graphics:mask_22_graphics_12,x:19.5,y:67.1}).wait(1).to({graphics:mask_22_graphics_13,x:17.8,y:65.2}).wait(1).to({graphics:mask_22_graphics_14,x:16.1,y:63.3}).wait(1).to({graphics:mask_22_graphics_15,x:14.4,y:61.4}).wait(1).to({graphics:mask_22_graphics_16,x:12.8,y:59.5}).wait(1).to({graphics:mask_22_graphics_17,x:11.1,y:57.7}).wait(1).to({graphics:mask_22_graphics_18,x:9.4,y:55.8}).wait(341));

	// mc1b
	this.mc1b = new lib.mc1b();
	this.mc1b.name = "mc1b";
	this.mc1b.parent = this;
	this.mc1b.setTransform(12.7,59.6,1,1,0,0,0,12.7,13.3);
	this.mc1b._off = true;

	var maskedShapeInstanceList = [this.mc1b];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_22;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1b).wait(8).to({_off:false},0).wait(351));

	// Layer_27 (mask)
	var mask_23 = new cjs.Shape();
	mask_23._off = true;
	var mask_23_graphics_0 = new cjs.Graphics().p("AgVCEIAAkHIArAAIAAEHg");
	var mask_23_graphics_1 = new cjs.Graphics().p("AgpCEIAAkHIBTAAIAAEHg");
	var mask_23_graphics_2 = new cjs.Graphics().p("Ag9CEIAAkHIB7AAIAAEHg");
	var mask_23_graphics_3 = new cjs.Graphics().p("AhRCEIAAkHICiAAIAAEHg");
	var mask_23_graphics_4 = new cjs.Graphics().p("AhkCEIAAkHIDJAAIAAEHg");
	var mask_23_graphics_5 = new cjs.Graphics().p("Ah4CEIAAkHIDxAAIAAEHg");
	var mask_23_graphics_6 = new cjs.Graphics().p("AiMCEIAAkHIEZAAIAAEHg");
	var mask_23_graphics_7 = new cjs.Graphics().p("AigCEIAAkHIFBAAIAAEHg");
	var mask_23_graphics_8 = new cjs.Graphics().p("AizCEIAAkHIFoAAIAAEHg");

	this.timeline.addTween(cjs.Tween.get(mask_23).to({graphics:mask_23_graphics_0,x:65.8,y:86.4}).wait(1).to({graphics:mask_23_graphics_1,x:63.3,y:86.4}).wait(1).to({graphics:mask_23_graphics_2,x:60.7,y:86.4}).wait(1).to({graphics:mask_23_graphics_3,x:58.2,y:86.4}).wait(1).to({graphics:mask_23_graphics_4,x:55.7,y:86.4}).wait(1).to({graphics:mask_23_graphics_5,x:53.1,y:86.4}).wait(1).to({graphics:mask_23_graphics_6,x:50.6,y:86.4}).wait(1).to({graphics:mask_23_graphics_7,x:48.1,y:86.4}).wait(1).to({graphics:mask_23_graphics_8,x:45.6,y:86.4}).wait(351));

	// mc1a
	this.mc1a = new lib.mc1a();
	this.mc1a.name = "mc1a";
	this.mc1a.parent = this;
	this.mc1a.setTransform(44.6,82.3,1,1,0,0,0,17.1,9.1);

	var maskedShapeInstanceList = [this.mc1a];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_23;
	}

	this.timeline.addTween(cjs.Tween.get(this.mc1a).wait(359));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = null;


(lib.h_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// text
	this.text = new cjs.Text("Επιλέγω το αντίστοιχο κουμπί και παρακολουθώ \nτους κύριους εμπορικούς δρόμους της Μινωικής \nΚρήτης κατά το διάστημα 2000-1400 π.Χ.", "20px 'Trebuchet MS'");
	this.text.textAlign = "center";
	this.text.lineHeight = 25;
	this.text.parent = this;
	this.text.setTransform(231.5,12);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	// Layer 3
	this.instance = new lib.h_text_back();
	this.instance.parent = this;
	this.instance.setTransform(89.9,47.8,0.671,1.079,0,0,0,134,44);
	this.instance.shadow = new cjs.Shadow("rgba(0,0,0,1)",2,2,4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.h_mc, new cjs.Rectangle(-3.3,-3.3,475,109), null);


(lib.first_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// back
	this.mctitle = new lib.mctitle();
	this.mctitle.name = "mctitle";
	this.mctitle.parent = this;
	this.mctitle.setTransform(240,110,1,1,0,0,0,240,110);

	this.timeline.addTween(cjs.Tween.get(this.mctitle).wait(1));

}).prototype = getMCSymbolPrototype(lib.first_mc, new cjs.Rectangle(-0.5,-0.5,1281,111.3), null);


(lib.btn1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// front
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0.949)").ss(1,1,1).p("A2LiIMAsXAAAQAyAAAAAyIAACsQAAAzgyAAMgsXAAAQgyAAAAgzIAAisQAAgyAyAAg");
	this.shape.setTransform(144.4,13.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.298)").s().p("A2LCJQgyAAAAgzIAAisQAAgyAyABMAsXAAAQAygBAAAyIAACsQAAAzgyAAg");
	this.shape_1.setTransform(144.4,13.3);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#CCCCCC").ss(1,1,1).p("A2LiIMAsXAAAQAyAAAAAyIAACsQAAAzgyAAMgsXAAAQgyAAAAgzIAAisQAAgyAyAAg");
	this.shape_2.setTransform(144.4,13.3);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(153,153,153,0.098)").s().p("A2LCJQgyAAAAgzIAAisQAAgyAyABMAsXAAAQAygBAAAyIAACsQAAAzgyAAg");
	this.shape_3.setTransform(144.4,13.3);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#999999").ss(1,1,1).p("A2LiIMAsXAAAQAyAAAAAyIAACsQAAAzgyAAMgsXAAAQgyAAAAgzIAAisQAAgyAyAAg");
	this.shape_4.setTransform(144.4,13.3);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("rgba(255,0,0,0.098)").s().p("A2LCJQgyAAAAgzIAAisQAAgyAyABMAsXAAAQAygBAAAyIAACsQAAAzgyAAg");
	this.shape_5.setTransform(144.4,13.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_3},{t:this.shape_2}]},1).to({state:[{t:this.shape_5},{t:this.shape_4}]},1).wait(1));

	// Layer 1
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#FF0000").ss(4,1,1).p("AiLgiIEXAAIAABFIkXAAg");
	this.shape_6.setTransform(35.5,13.6);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FF0000").s().p("Aj7ABIDYh9IADD5gAgaAkIAAhFIEXAAIAABFg");
	this.shape_7.setTransform(24.3,13.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6}]}).to({state:[{t:this.shape_7},{t:this.shape_6}]},1).to({state:[{t:this.shape_7},{t:this.shape_6}]},1).wait(1));

	// text
	this.text = new cjs.Text("Εμπορικοί δρόμοι Μινωιτών", "18px 'Trebuchet MS'");
	this.text.lineHeight = 26;
	this.text.parent = this;
	this.text.setTransform(67,3.5);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(2).to({color:"#FF0000"},0).wait(1));

	// Layer_4
	this.b = new lib.btnb();
	this.b.name = "b";
	this.b.parent = this;
	this.b.setTransform(144.4,13.3,1,1,0,0,0,147,13.7);

	this.timeline.addTween(cjs.Tween.get(this.b).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3.6,-1.4,296,29.3);


(lib.startMc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer_3
	this.tint1 = new lib.tint1();
	this.tint1.name = "tint1";
	this.tint1.parent = this;
	this.tint1.setTransform(473.8,309.9);

	this.timeline.addTween(cjs.Tween.get(this.tint1).wait(1));

	// Layer_2
	this.instance = new lib.first_mc();
	this.instance.parent = this;
	this.instance.setTransform(0,281.9,1,1.536);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = getMCSymbolPrototype(lib.startMc, new cjs.Rectangle(-0.5,281.2,1281,171), null);


// stage content:
(lib.minoan_crete_v1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		var _root = this;
		stage.enableMouseOver(frequency);
		var frequency = 3;
		
		
		_root.btn1.b.visible=false;
		// Embedded map mode: no legacy splash screen and no legacy route animation at startup.
		_root.startMc.visible=false;
		_root.startbackMc.visible=false;
		_root.mc1.gotoAndStop(0);
		
		_root.btn1.addEventListener("click", clickBtn.bind(_root));
		
		function clickBtn()
		{
			if(_root.btn1.b.visible==true){
			_root.mc1.gotoAndStop(0);
			_root.btn1.b.visible=false;
			} else{
			_root.mc1.gotoAndPlay(1);
			_root.btn1.b.visible=true;
			}
		}
		
		/////-------------START-ANIMATION------------------///////
		
		_root.startMc.tint1.alpha=0;
		
		
		_root.startMc.alpha = 0;
				createjs.Tween.get(_root.startMc)
				.wait(1).to({alpha:1}, 500).call(handleComplete);
		function handleComplete() {
		        createjs.Tween.get(_root.startMc.tint1)
				.wait(500).to({alpha:1}, 500).call(handleComplete1);
		    }
		
		function handleComplete1() {
		        createjs.Tween.get(_root.startMc)
				.wait(2500).to({alpha:0}, 1000);
				createjs.Tween.get(_root.startbackMc)
				.wait(3500).to({alpha:0}, 500).call(handleComplete2);
				
		    }
		function handleComplete2() {
			_root.startbackMc.visible=false;
			_root.startMc.visible=false;
		    }
		
		
		///////-----------BTN HELP--------------------------//////////
		_root.p_mc.visible=false;
		_root.h_mc.visible=false;
		
		
		_root.p_btn.addEventListener("mouseover", mouseOverP_btn.bind(this));
		_root.p_btn.addEventListener("mouseout", mouseOutP_btn.bind(this));
		
		
		function mouseOverP_btn()
		{
			_root.p_mc.visible=true;
		}
		function mouseOutP_btn()
		{
			_root.p_mc.visible=false;
		}
		
		_root.h_btn.addEventListener("mouseover", mouseOverH_btn.bind(this));
		_root.h_btn.addEventListener("mouseout", mouseOutH_btn.bind(this));
		
		
		function mouseOverH_btn()
		{
			_root.h_mc.visible=true;
		}
		function mouseOutH_btn()
		{
			_root.h_mc.visible=false;
		}
		
		_root.i_btn.addEventListener("click", fl_ClickToGoToWebPage);
		
		function fl_ClickToGoToWebPage() {
			window.open("dschInfo.html", "_blank");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// startMc
	this.startMc = new lib.startMc();
	this.startMc.name = "startMc";
	this.startMc.parent = this;

	this.timeline.addTween(cjs.Tween.get(this.startMc).wait(1));

	// start_back
	this.startbackMc = new lib.startbackMc();
	this.startbackMc.name = "startbackMc";
	this.startbackMc.parent = this;
	this.startbackMc.setTransform(639,359,1,1,0,0,0,639,359);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(1,1,1,3,true).p("Ehj/g4PMDH/AAAMAAABwfMjH/AAAg");
	this.shape.setTransform(640,360);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.startbackMc}]}).wait(1));

	// info-help
	this.h_mc = new lib.h_mc();
	this.h_mc.name = "h_mc";
	this.h_mc.parent = this;
	this.h_mc.setTransform(809.5,523.6);

	this.timeline.addTween(cjs.Tween.get(this.h_mc).wait(1));

	// p_mc
	this.p_mc = new lib.p_mc();
	this.p_mc.name = "p_mc";
	this.p_mc.parent = this;
	this.p_mc.setTransform(886.9,553.3);

	this.timeline.addTween(cjs.Tween.get(this.p_mc).wait(1));

	// sub btn
	this.h_btn = new lib.h_btn();
	this.h_btn.name = "h_btn";
	this.h_btn.parent = this;
	this.h_btn.setTransform(1080.5,651.7,2.145,2.139);
	new cjs.ButtonHelper(this.h_btn, 0, 1, 2);

	this.i_btn = new lib.i_btn();
	this.i_btn.name = "i_btn";
	this.i_btn.parent = this;
	this.i_btn.setTransform(1225,670.1,2.141,2.139);
	new cjs.ButtonHelper(this.i_btn, 0, 1, 2);

	this.p_btn = new lib.pl_btn();
	this.p_btn.name = "p_btn";
	this.p_btn.parent = this;
	this.p_btn.setTransform(963.5,651.7,2.145,2.139);
	new cjs.ButtonHelper(this.p_btn, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.p_btn},{t:this.i_btn},{t:this.h_btn}]}).wait(1));

	// back_subBtn
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(51,51,51,0.898)").s().p("A6oGkIAAtHMA1RAAAIAANHg");
	this.shape_1.setTransform(1105.9,672.8);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

	// btn
	this.btn1 = new lib.btn1();
	this.btn1.name = "btn1";
	this.btn1.parent = this;
	this.btn1.setTransform(1017.7,295.6,1,1,0,0,0,59.8,5.2);
	new cjs.ButtonHelper(this.btn1, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn1).wait(1));

	// table
	this.text = new cjs.Text("Μινωικές θαλάσσιες επικοινωνίες\n2000 - 1400 π.Χ.", "22px 'Trebuchet MS'", "#990000");
	this.text.textAlign = "center";
	this.text.lineHeight = 30;
	this.text.parent = this;
	this.text.setTransform(1106.1,199.8);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#000000").ss(1,1,1).p("Aakr3Mg1HAAAIAAXvMA1HAAAg");
	this.shape_2.setTransform(1105.9,263.5);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#F3F4D5").s().p("A6jL4IAA3vMA1HAAAIAAXvg");
	this.shape_3.setTransform(1105.9,263.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.text}]}).wait(1));

	// cities
	this.text_1 = new cjs.Text("ΦΟΙΝΙΚΗ", "20px 'Trebuchet MS'");
	this.text_1.lineHeight = 30;
	this.text_1.parent = this;
	this.text_1.setTransform(688.8,351.3);

	this.text_2 = new cjs.Text("Μάρι", "16px 'Trebuchet MS'");
	this.text_2.lineHeight = 24;
	this.text_2.parent = this;
	this.text_2.setTransform(876.7,344.7);

	this.text_3 = new cjs.Text("Εύξεινος Πόντος", "italic 16px 'Trebuchet MS'", "#0000FF");
	this.text_3.lineHeight = 24;
	this.text_3.parent = this;
	this.text_3.setTransform(397.1,8.1);

	this.text_4 = new cjs.Text("Ερυθρά\nΘάλασσα", "italic 16px 'Trebuchet MS'", "#0000FF");
	this.text_4.lineHeight = 24;
	this.text_4.parent = this;
	this.text_4.setTransform(599,670);

	this.text_5 = new cjs.Text("Κύπρος", "italic 16px 'Trebuchet MS'", "#0000FF");
	this.text_5.lineHeight = 24;
	this.text_5.parent = this;
	this.text_5.setTransform(529.7,344.7);

	this.text_6 = new cjs.Text("Βύβλος", "16px 'Trebuchet MS'");
	this.text_6.lineHeight = 24;
	this.text_6.parent = this;
	this.text_6.setTransform(683,375.6);

	this.text_7 = new cjs.Text("Έγκωμη", "16px 'Trebuchet MS'");
	this.text_7.lineHeight = 24;
	this.text_7.parent = this;
	this.text_7.setTransform(593.1,344.7);

	this.text_8 = new cjs.Text("Λάπιθος", "16px 'Trebuchet MS'");
	this.text_8.lineHeight = 24;
	this.text_8.parent = this;
	this.text_8.setTransform(539.1,315.2);

	this.text_9 = new cjs.Text("Ουγκαρίτ", "16px 'Trebuchet MS'");
	this.text_9.lineHeight = 24;
	this.text_9.parent = this;
	this.text_9.setTransform(623.5,283.3);

	this.text_10 = new cjs.Text("Τροία", "16px 'Trebuchet MS'");
	this.text_10.lineHeight = 24;
	this.text_10.parent = this;
	this.text_10.setTransform(314,88.8);

	this.text_11 = new cjs.Text("π. Νείλος", "italic 10px 'Trebuchet MS'", "#0000FF");
	this.text_11.lineHeight = 18;
	this.text_11.parent = this;
	this.text_11.setTransform(444.5,672.5,1.455,1.454,-68.2);

	this.text_12 = new cjs.Text("Τάνις", "16px 'Trebuchet MS'");
	this.text_12.lineHeight = 24;
	this.text_12.parent = this;
	this.text_12.setTransform(520,516.8);

	this.text_13 = new cjs.Text("Μέμφις", "16px 'Trebuchet MS'");
	this.text_13.lineHeight = 24;
	this.text_13.parent = this;
	this.text_13.setTransform(495.2,574.9);

	this.text_14 = new cjs.Text("ΑΙΓΥΠΤΟΣ", "20px 'Trebuchet MS'");
	this.text_14.lineHeight = 30;
	this.text_14.parent = this;
	this.text_14.setTransform(370.1,591.4);

	this.text_15 = new cjs.Text("Α    Φ    Ρ    Ι    Κ    Η", "bold 20px 'Trebuchet MS'");
	this.text_15.lineHeight = 31;
	this.text_15.parent = this;
	this.text_15.setTransform(106,533);

	this.text_16 = new cjs.Text("Θ  Α  Λ  Α  Σ  Σ  Α", "20px 'Trebuchet MS'", "#0000FF");
	this.text_16.lineHeight = 31;
	this.text_16.parent = this;
	this.text_16.setTransform(342.5,393.6);

	this.text_17 = new cjs.Text("Μ  Ε  Σ  Ο  Γ  Ε  Ι  Ο  Σ", "20px 'Trebuchet MS'", "#0000FF");
	this.text_17.lineHeight = 31;
	this.text_17.parent = this;
	this.text_17.setTransform(56.1,399.6);

	this.text_18 = new cjs.Text("Αιγαίο Πέλαγος", "10px 'Trebuchet MS'", "#0000FF");
	this.text_18.lineHeight = 18;
	this.text_18.parent = this;
	this.text_18.setTransform(240.8,100.5,1.454,1.454,67.9);

	this.text_19 = new cjs.Text("Ιόνιο Πέλαγος", "10px 'Trebuchet MS'", "#0000FF");
	this.text_19.lineHeight = 18;
	this.text_19.parent = this;
	this.text_19.setTransform(41.6,150.1,1.455,1.454,58.4);

	this.text_20 = new cjs.Text("Εύβοια", "italic 10px 'Trebuchet MS'", "#0000FF");
	this.text_20.lineHeight = 18;
	this.text_20.parent = this;
	this.text_20.setTransform(187.3,147.5,1.455,1.455,35.2);

	this.text_21 = new cjs.Text("Μήλος", "italic 16px 'Trebuchet MS'", "#0000FF");
	this.text_21.lineHeight = 24;
	this.text_21.parent = this;
	this.text_21.setTransform(181.5,260.8);

	this.text_22 = new cjs.Text("Μυκήναι", "16px 'Trebuchet MS'");
	this.text_22.lineHeight = 24;
	this.text_22.parent = this;
	this.text_22.setTransform(94.5,210.4);

	this.text_23 = new cjs.Text("Κύθηρα", "italic 16px 'Trebuchet MS'", "#0000FF");
	this.text_23.lineHeight = 24;
	this.text_23.parent = this;
	this.text_23.setTransform(130.3,291.6);

	this.text_24 = new cjs.Text("Κρήτη", "italic 16px 'Trebuchet MS'", "#0000FF");
	this.text_24.lineHeight = 24;
	this.text_24.parent = this;
	this.text_24.setTransform(213.7,363.6);

	this.text_25 = new cjs.Text("Μάλια", "10px 'Trebuchet MS'");
	this.text_25.lineHeight = 18;
	this.text_25.parent = this;
	this.text_25.setTransform(239.7,291.5,1.455,1.455,43.2);

	this.text_26 = new cjs.Text("Φαιστός", "16px 'Trebuchet MS'");
	this.text_26.lineHeight = 24;
	this.text_26.parent = this;
	this.text_26.setTransform(180,340.7);

	this.text_27 = new cjs.Text("Κνωσός", "16px 'Trebuchet MS'");
	this.text_27.lineHeight = 24;
	this.text_27.parent = this;
	this.text_27.setTransform(180.5,321.2);

	this.text_28 = new cjs.Text("Ζάκρος", "16px 'Trebuchet MS'");
	this.text_28.lineHeight = 24;
	this.text_28.parent = this;
	this.text_28.setTransform(274.4,321.2);

	this.text_29 = new cjs.Text("Ρόδος", "italic 16px 'Trebuchet MS'", "#0000FF");
	this.text_29.lineHeight = 24;
	this.text_29.parent = this;
	this.text_29.setTransform(375.8,283.3);

	this.text_30 = new cjs.Text("Μίλητος", "16px 'Trebuchet MS'");
	this.text_30.lineHeight = 24;
	this.text_30.parent = this;
	this.text_30.setTransform(355.3,231.3);

	this.text_31 = new cjs.Text("Μπεϋτζέ-Σουλτάν", "16px 'Trebuchet MS'");
	this.text_31.lineHeight = 24;
	this.text_31.parent = this;
	this.text_31.setTransform(426.9,184.8);

	this.text_32 = new cjs.Text("Μ  ι  κ  ρ  ά      Α  σ  ί  α", "bold 20px 'Trebuchet MS'");
	this.text_32.lineHeight = 30;
	this.text_32.parent = this;
	this.text_32.setTransform(407.5,124);

	this.text_33 = new cjs.Text("ΧΑΤΤΙ", "20px 'Trebuchet MS'");
	this.text_33.lineHeight = 30;
	this.text_33.parent = this;
	this.text_33.setTransform(479.7,92.6);

	this.text_34 = new cjs.Text("Χαττούσα", "16px 'Trebuchet MS'");
	this.text_34.lineHeight = 24;
	this.text_34.parent = this;
	this.text_34.setTransform(495.7,68);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text_34},{t:this.text_33},{t:this.text_32},{t:this.text_31},{t:this.text_30},{t:this.text_29},{t:this.text_28},{t:this.text_27},{t:this.text_26},{t:this.text_25},{t:this.text_24},{t:this.text_23},{t:this.text_22},{t:this.text_21},{t:this.text_20},{t:this.text_19},{t:this.text_18},{t:this.text_17},{t:this.text_16},{t:this.text_15},{t:this.text_14},{t:this.text_13},{t:this.text_12},{t:this.text_11},{t:this.text_10},{t:this.text_9},{t:this.text_8},{t:this.text_7},{t:this.text_6},{t:this.text_5},{t:this.text_4},{t:this.text_3},{t:this.text_2},{t:this.text_1}]}).wait(1));

	// cities circle
	this.instance = new lib.circle_city();
	this.instance.parent = this;
	this.instance.setTransform(890.6,338.9,1.212,1.212,0,0,0,3.1,3);

	this.instance_1 = new lib.circle_city();
	this.instance_1.parent = this;
	this.instance_1.setTransform(676.1,378.3,1.212,1.212,0,0,0,3.1,3.1);

	this.instance_2 = new lib.circle_city();
	this.instance_2.parent = this;
	this.instance_2.setTransform(678.9,305.5,1.212,1.212,0,0,0,3,3);

	this.instance_3 = new lib.circle_city();
	this.instance_3.parent = this;
	this.instance_3.setTransform(483.7,580.5,1.212,1.212,0,0,0,3.1,3);

	this.instance_4 = new lib.circle_city();
	this.instance_4.parent = this;
	this.instance_4.setTransform(513.5,517.3,1.212,1.212,0,0,0,3,3.1);

	this.instance_5 = new lib.circle_city();
	this.instance_5.parent = this;
	this.instance_5.setTransform(295.3,341.1,1.212,1.212,0,0,0,3,3);

	this.instance_6 = new lib.circle_city();
	this.instance_6.parent = this;
	this.instance_6.setTransform(267.6,337.5,1.212,1.212,0,0,0,3,3);

	this.instance_7 = new lib.circle_city();
	this.instance_7.parent = this;
	this.instance_7.setTransform(244.4,346.9,1.212,1.212,0,0,0,3,3);

	this.instance_8 = new lib.circle_city();
	this.instance_8.parent = this;
	this.instance_8.setTransform(244.4,331.3,1.212,1.212,0,0,0,3,3);

	this.instance_9 = new lib.circle_city();
	this.instance_9.parent = this;
	this.instance_9.setTransform(148,258.3,1.212,1.212,0,0,0,3,3.1);

	this.instance_10 = new lib.circle_city();
	this.instance_10.parent = this;
	this.instance_10.setTransform(158.9,218.3,1.212,1.212,0,0,0,3,3.1);

	this.instance_11 = new lib.circle_city();
	this.instance_11.parent = this;
	this.instance_11.setTransform(308.7,96,1.212,1.212,0,0,0,3,3.1);

	this.instance_12 = new lib.circle_city();
	this.instance_12.parent = this;
	this.instance_12.setTransform(532,87.3,1.212,1.212,0,0,0,3,3);

	this.instance_13 = new lib.circle_city();
	this.instance_13.parent = this;
	this.instance_13.setTransform(346.6,230.5,1.212,1.212,0,0,0,3,3);

	this.instance_14 = new lib.circle_city();
	this.instance_14.parent = this;
	this.instance_14.setTransform(421.8,189.1,1.212,1.212,0,0,0,3,3);

	this.instance_15 = new lib.circle_city();
	this.instance_15.parent = this;
	this.instance_15.setTransform(594.6,339.3,1.212,1.212,0,0,0,3.1,3);

	this.instance_16 = new lib.circle_city();
	this.instance_16.parent = this;
	this.instance_16.setTransform(561.5,336.8,1.212,1.212,0,0,0,3,3.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// mc1
	this.mc1 = new lib.mc1();
	this.mc1.name = "mc1";
	this.mc1.parent = this;
	this.mc1.setTransform(520.9,353.1,1.455,1.455,0,0,0,252.5,110.6);

	this.timeline.addTween(cjs.Tween.get(this.mc1).wait(1));

	// rivers_lakes
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#0000FF").ss(0.5,1,1).p("EBGAgjLQgLAAgKAFQgJAFgNAAQgXAAgngdQgNgMgGgEQgKgJgPgBIg+AAQgXAAgYgSQgYgRgigKQgigJgjAAQgbAAgjgLQgkgKgcAAQgPAAg6AWQg9AYgCAAQgnAGhCgCQgogBgaAMQglAXgoARQgKAEglAdQgKAGgTAEQgcAIgBAAQhCAKgsAMQhQAVgqAzQgIAIgdAVQgkAbgLAHQgqAUgRASQgRASAAAYQAAAjAaAoQAFAHAmAtQAWAaA6gBQAUgBAPAOQAQAPADAbQACAZAHAIQAKAKAgABQAWAAANAJQAIAGATAVQAhAnAOAWQAaAoAAAjQAAAAgIAxQAAABgLAUQgMASgCAJQgOArgFAOQgFALgQAeQgQAcgmAqQgdAjgMARIgLgCIAAAvQAbArAjAsQAiAsAcAaQAGAFAWADQAgACACAAQAQADAfAIQAfAJAbANQAgARAQAFQADABAUAHQAUAHALAAQAOAAAhAHQAuADAQAIQAIAEARAOQABABAMAEQAMAFAFAEIA2AzQAFAFAaAVQAPAMAJANQANAUADAeQADATACAoQAHA+AXAsQARAeA4BEQAdAjAHAQQACAGAKANQAHAJADAQQAGAhAFAOQAHAUALAJQAwAlAcARQAKAGAUAQQAUANAQAFQAbAJAYABQANABAiAAQAJABAGAJQALARADACQAJAKANAUEAYxgyBQAFATAOAGIAOACQAHABAAAJQAAABAHABQAHACABADQABADAKAEQAHABAPARQAaAcAlgDQAYgCAAAjQAAAWgSAhQgFAIgOAMQgQANgFAHQgRAVgUAeQgGALgLAGQgOAHgJAFQgoAWgQAKQgcAPgVAEQgHABgSAKQgMAFgSgCQgPgCgRAKQgNAHgJALQgbAdgJAIQgZAUgaAFQg6AIglAuQgHAJgRAMQgOAKgGANQgJASgDAOQgDAMgCAcQgCAJgFAFQgGAFgCADIgOAXQgEACgFASQgGATAAALQAAAPALBQQACATAPAQQAIAJATARQAEAGAWAWQASAQAKATQAHAMAYAnQABACACADQACAFACAFQAEAFAFAEQAGAHAXATQACACAJAKQAIAIADACIAZAOQACAAAMAHQALAHABAFQABAMAGAYQAFAhARAAQAAAAAVgBQANgBAGACQAKACAYADQAXADAUAKQACABAQAEQATAFAGAFQACAAAXAZQAcATAnAkQAiAdAiAAQAwAACJgvQAPgHAtgUQAugUAHgFQBLguAmgeQAKgHAtgwIAggrQALgSAzg7QAmgkAfgXQAdgVAsgZQAHgFALgQQACgCAQgJQAGgFAUgnQAnhAAegpQATgbAWgSQANgLAegZIAyg2QAdgfAlgYQAjgXATgUQAPgNAWgHQAWgKASAAIAzAAQAOAAASgBQAJgCAKAAQAkgEASAAQAiAAAHAJQAJALA0AJEAjTg3wQgEA+gSAvQgJAVgOAWQgQAbgJAHQg5AhgXAKQgdAMgYACQgIABgrAAQg3AHgTgTQgFgDgaggQgHgIgSAAQgTAAgbAZQgIAHgZAaQgKAKgVATQgQANgKANQgJAKgZAGQgdAHgLAGQgtAUgXAKQgGADgEACQgBABgBAAAZEv7QAHgDASgDQAQgFADgOIALg3QAVgUAugFQAsgFAJgKQADgFADgWQAEgXAEgFQANgUAbgXQAfgdAHgJQARgVAAgXQgIgvAAgJQAAgHALgsQAGgZACgIQABgIACgDQACgCAFgFQAEgEANgKQANgKADgFQAFgIAJgZQAKgeANgGQABgBAcgYQAPgJAZgCQAQgDAUgQEAztgTaQgFAFgCADAduJwQgCADgKALQgLALgDAEQgDAGAAATQgBAKABAOIAAAjQAAACACABIAFAEQABABAAADQAAACACABQACAAADAAAdcMbQgEALAAAWAdUOlQAAAWgHAgQgHAfAAAVQAAAFAGASQAFASAAAJQAAALgFAOQgIAVgBAJQgEAMABAWQABAMACAXQAAAogEBMQAAAPAHAdIACAAIABAAEAO8gsoQgCgKAHgOQAHgOALgFQALgFAOgCQAHgDAHgDQAKgIABgBQAZgQALgKQALgMATgXQAJgNAUgRQAWgTAWgKQACgBAMgJQANgHANgBQAfgCAMgJQATgRAVgJQAFgCAPgBQARgCAHgBQAGgCAigQQAhgQAOgDQACAAAwgSQAhgMATgDQATgCAWgNQAIgFAMgJEAUhgwYIgLAAQAAAIgDASQAAAXAZAVQAZAUAAAbQAAAdgtArQgvAmgCADQgHAJgmArQgeAggOASQgBABgBACEAUdglIQAqgGAdgcQAfgeAAgpQgHhAAAgJQAAgcAHg0QgFgNAOgTQATgcABgFQAJgVACgNQAIgXgEgUQAAgCAEgLQAFgLABgIQABgGAGgFQAHgHAJAAEAWogqLQALAGAFATQAFAVAHAFQAKAHAVgBQAMAAAVgCQALAAATAMQAJAFAKAIQAPAIAgAVQBCAWAOArEAEcgoQQARgLAIgHQAEgDAGgCIAMgFQARgIABgSIAAggQgEg0AAgZQAAgQgGgbQgCgEgIgGQgJgGgEgDQgRgPgKgwQgJgoAAgqQAAgoAEgaIAEAAEAEcgoQQAKACAOACQAeAEABAAQAUAAAQgIQAGgCAOgDQALgDAFgCQAAgBASgTQAQgSAKgGQAxggBHAAQAHAAAWAGQAKAEADAFQACADAAAIQAAAFgEAMQgEAKAAAFQAcAmABACQAFAFAFANQAGARgBAMQgEATAIAJQADAFAHAKQALAcAAAUQAAAIgFAwQgGAxAAALQAAAJgOAnQgEAIgDAUQgEARgIABQgMAFgrAAQgoABgNAFQgtASgIACQgMADgmAAQgrAAgQgFQgZgJgjgeQgqgngQgMQgMgJgPgCIggAAQgZAAgTAOQgWASgOAIQgMAHgFAFQgIAJAAALQAAAEgBAVQAAAOgCAIEgBTgyIQgRAFgPARQgDACgFAKQgHAKAAAHIAAAoQAAAIgEAHQgFAJgBAFQgOAigTAjQgEAGgUAQQgSAPgCAGQgGAQgCAVQAAARgVAFQgcAFgaAjQgtArgIAMQgKANAAA7IAAAkQABAKAGACQADABANACQAJACAVANQAVAMADAGQAOAjAPASQAWAXAdAAQAoAADBgSQACAAAjAEQAiAEAPgBQANgBAZAFQANACAZAFQAGABAgAIQAYAHAPgCQAHAAALAAEgOsgsDQgIAMAAAjQAAAVgWATQgRANgKAIQgRAPgLAPQgPAYABBDQAAAOgMAZQgOAZAAAQQAAARAGALQAFAKAAAKQAAAGgGACQgLAEgBACQgDADAAAXQAAAIAFARQAFARAAAJQAAAJACAUQAAATgCANQgFAgAUAOQARAOAigBQAagCAQAWQARAVAZgBQAogFBDALQARAAAFgGQAHgKAlgDEgObgp3QgPAHgEALQgDAFAAATQAAAUAPAUQAPAVASAAQASAAAMgGQAHgFARgOQASgLAmAAQAoAAAOALQAJAHAbAaQAIAGAMADQAHACAUADIAHAIQAHAGAEABQAHABANACQAJAAAIgGQAHgIADAAQAOAAANANQAAABASATQgFAGgKAJQgIAGAAAIQAAAKAPAJQASANAEAIQAEAIAHASQAHARAIAIQAHAHArAWQAAALAHAMQAIAOAAALQAAAQgJAIQgLAIgFAdQgFASgSATQgHAMgHAiQgIAigDAGIgEAAA329jQABgNALgQQAKgOAKgIQAGgFAXgDQATgEALAAQAPAAAPAIQAUAJAPACQANABAbAAQAOAAARgBQAKAAAaAMQAbANABAAQADAAAmAGQAgADAKgBQAMgCAVAJQAaAKADABQAqAHASAAQAeAAAHgPQAOgZAJgHQAKgHAigNQAjgNAMAAQALAAAQAIQAWAKACAAQAcAIAeAAIAhgCQATgBANADQACAAAGAFQAHAFAEABIAdAAQAGAAAtgIQALgCAHgKQAFgKgCgKQgGgeATgTQAKgKAWgPQANgNATgWQAQgRARgNQAMgKANgTQAUgeACgDA2f1uQAIAAALgOQAKgLAEgLQAHgcAhgFQAFAAATgDQAWgEAPgIQAGgCANgKQAMgJARAAQAEAAAaAGQAbAFAFAAQANAAAKgJQAKgLARgCQAIgBAWgCQAUgBAMgKQAGgGAIgIQAGgFAGAAQASAAALgDQAGgDATgFQADgBACgHQAEgGAGAAQACAAAmAOQADAAAPgOQAOgPAIAAQAJAAAoAIQAMAAAOgNQAPgMATACQAQADAPgEQAJgCATgHQAHgEALgOQALgNAGgCQAZgKAbgIQAWgJADAAQACgDANgYQgCgZACgIQACgPAMgLQAVgTAPgZQAVgjAQgTQAIgKAQgIQAOgGAFgMQACgFADgaQAEgbACgEQAFgNAggmQAFgJAMgXQAIgRAHgKQAFgIALgTQAJgTAIgMQAHgLALgJQAHgGATgOQArgjAJgGQATgNAegLAALwuIAOgRQALgPAAgIQAAgMgUgYQgTgXAAgNQABgRgBgEQgFgGgFgKQgCgCgKgLQgIgHABgJQACgggBg4QgBhdAAgBQAEgdAAgPQAAgGgFgJQgHgJgDgEQgKgOgYgOQgXgOgIgKQgogygPgVQgWgigKgoAph0uQADgqAAgHQAAgRgLgTQgPgcgDgJQgHgQABgdQACgfAAgPApyyxQAJgVgDghQgCgMAFgSQAGgTABgKQABgGAAgGQALgUA9AAQAggBARgIQARgJAVAAQALAAAzAKQAIACAZACQAFAAAMAEQAKAEAFAAAs8vhQAcgPAMgOQAFgHAAgUQABgVAJgHQAPgPAKgEQAOgGALgIQAGgFAtgfQARgUAYgaQADgFACgEQAIABAKgGQAKgGAGABQAMAAAVADQAagCAPgJQAMgHAQAAQARAAAQASQAGAGAXAMAE/yoQAcADAQgRQARgUAQAAQAMAAAHAHQAMAJAYAGQAGABAIAGQAHAHAEAAQASABAIAHQAdATAIAcQADARAAApAFGzOQAEgQAJgPQAGgPAAgPQAAgPgPgVQgQgWgBgLQgCgTABggQABghAAgEQAAhFADgdACAwYQAAgFAOgSQAOgTAAgHQAAgMgFgRQgFgSAAgKQAHg4AAgJQAAgZgFgZQgGgYAAgTQAAgTAHgbQAIgbADgMQAag4AAgIQAAgGgMgRQgKgSgIgIQgggggLgSQgUgggHgbQgCgQgEgtADe1CQAbANAEADQATALAMARQACADAPAiQAKAYAPALAE/yoQABgHABgEQADgLAAgIQAAgFACgDAD4v0QAIgKACgbQACgaAJgJQAUgWAFgJQAJgLAGgUQACgIACgMQACgOABgGQABgEACgCEgdJg30QAGAGAfAMQAOAFAWAKQAFACAiAFQAhAHAFALQAAADACAFQAAACABAAQAFARAHAaQAOA0AAARQAAAdgYAWQgeAVgMAKQgnAigCACQgVAWAAAaQAAAUAOAZQAMAZAAAOQAAAmgvAUQgLACgFADQgJADgMAKQgWARgLABEgaxg2yQAQgeADgrIAEAAEgsxg30IgDAAIAAAkQAGARAQAVQAYAdABADQATAdABACQAPASAQABQAZADAeABQASADAOAMQAIAFARAWQAMANAOAHQANAGAbgDQAfgCANADQAQACATARQASAPAJAQQAKAUAqAdQAjAXAAAcQAAAMgJASQgJATAAAFQAAABAJARQAKASADAKEgw6g30QgDAQAGAYQAGAaANAKQAZAYAGAIQALAOAFAUQAAABgBAWQAAAPAIACQAJABgBAFQAAAFADAAQACAAADADQAEAEACAAQAGACALABQAJACAHADQAOAGAAATQAAANAAAcQAAAYAEASQAAACAEACQADACAAACQAAACADACQABACAAABQAAAEAHAHQACADANAaQAHAJACADQABAAAMAHQAMAGAJAMQASAWACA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MQASgMAKgIEg3ugWfQADABAEABQAQAAARgrQAEgOAPgIQASgHAGgFQATgMARAAQAKAAAXACQAQAAANgFQANgGARAAEg3ugWfQAOANAaAPQAOAKAhATQAcAQAwAxEgzTgTSQgNANgQBAQAAAKAEAGQAEAIAOANQARAOAIALQAIAJADAMQABADAHACQAGAEABAGQABALADAKQACAGAFAKEg6ogW6IAoAAQAPAMAWADQANACAeABQAZACApAHAG0aqQADAAABgBQAGgBAXAAQAfAAAFACQAKAFAUAdQAHALADAdQAEAIAFAGQADAEAHAIIASAAQAEgKgEgeQgDgSAKgTQgFgSAKgRQAGgJALgOAG0aqQACgDAFgMQAFgKAAgGQAAgLghgLQgCgBgIgJQgIgHgIgBQgigBgKgDQgOgDAAgYQAEgcAAgKQAygCACAAQARgFAAgeQAAgTgEgGQgKgSgBAAIgFAAABQYeQABAEAFANQAFAOAAAMQAAAPADAkQAAAGgGAUQgHATgBAKIAAA6QAAAogEBgQAAAPAFAQQADAIAKAVQAEAHACAZQABALAFAIQAAgDABgCQADgGADAAQAIAAAAgKQgCgLABgEQADgNALgGQAHgDADgHAB8XvQASADAlAAQACAJAJANQAGAHAMAPQALAPAdAFQAuAHAFACQgLAJgxAyQgfAggaASQgNAJgKAWQgKAXAAASQAAAPgKAdQgDAJABARQABAKABANIAAAqQAAAGADAKQAEAKAAAEQAAAJgCAFQAKABAPgKQASgMAGgFQAGgFAWAAQASgBAFgIQAHgPAXgXQAcgZALgKIAWgSQAQgTACgDIAdgzQAFgFAQgKQAPgHAEgHQAHgLAHgFEAB+AiDIgKhSQgDgtgEgTQAAgCgBAAQgCAAAAAAQgCgFABgDQABADACAFQACAAAEgCQgFgEgDgFQgBABAAACQgJgXgUgFQgegJgHgeQgCgDgEhAQgEgpgHgNQgWgkAAgXQADgTAAgQQABgggEgNQAAgDgghBAgbdTQAEAIADARQABAOALAKQALALABAJQAHAngDATQgFAdATAaQAEAGAhAeQAGAGAOAUQANARAHAEQAOAKAEAJQADAFAGAPQACAGADAGQADAIADAVQACALAAAPQADAkAAAhQAAAigfAvQgeAtADAwQABAegLAMQgVAUgFALQgOAZgPAOQgVASgEAFQgGAHgLAeQgHARgJAaQgBACgIAKQgJAMgDAJQgDAGgKAPQgIAOgCAIIgKAzQgEALgIAEQgIAIgCAGQgDAHgHAhQgIAjAAANQAAAYAVAZQAWAZAAARQAAANAAAsQgBAmABAZQAAAaAZARQATAMAAAyQgBAsAFAgQACAQAFANIADAAEAB+AiDIAFApIAGAAAmdaSIgEAAIAAAaQAdAdASAaQALAKAtAAQAjAAALgEQAFgCADgGQABgCAaAAAlZZjQAUAMAyBAQAHAIAJAQQAHALANAJQADABADADQAGACAJAFQALAFAIAJQATAVAZATQAPALAcAWQAOALAwAAQAQgBAGAKQAAABAAABIABAAAiYYoQgDAIAAAQQAAAdAwAcQAyAdAEAWQAGAzAMAdQAFAOAAAYQACAmAAAJQABAAAAACEgAqA0MQgBAPAFAQQAFARABASQAAAIgBAaQAAAYAIAHQAFAEAIADQAIADAEAFQABABAEAOQAEAPACADQAKAOAMAvIADAA");
	this.shape_4.setTransform(479.3,360.9);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f().s("#000000").ss(1,1,1,3,true).p("EAvigDhQgFABgDAAIAAAEEAvigDhQgCABgCAAIAAASIAvAAQAAgCAFgDQADgCADAAQgGgWgSAAQgFAAgOAGQgEABgDACQgDAAgBABgEArcAVGQACgDAFAAIAAADIAPAAIAAAZIgWAAgEArnAX0IASAAQAEgLAAgjQAAgmgEgOQgEgEgJAAQgBAAgBAAQgFAFgGAAQgRADgCACQgCACAAAWQAAAPADAFQACAEANALQABACAGAAQADAAABAJIADAOQACAIgFAAgEArnAX0IAAAAEArcAesQABAAACAAQAAALgCAhQgDAbACAQQAAAGAEADQAFAEACAJQAAAHgEAPQgBAMAFAGQAHAHAAAIQgSAmgHACIgeAAQgDAHAAAUQAAAYADALQAIAAAOADIAAAaQgOAHgGAAQgEAAgLgHQgLgHgBgEQgEgIAAgkQAAgnAHgVQAKgiAFgoQABgLgCgYQgBgVACgKQABgEAGgIQAHgJABgBQAFgJADgDQABgCACAAQAAgBACgBQADgBAGAAQACgBADAAANo2RQAEAAABABQABABAJAIQAGAFALAAIANgDQAPgEAIgEQAIgEAGgBQAFgBALgBQACAAAGgCQAFgBACgBIAJgBQACAAACgEQAGAAABgCIACgFQADgFADgCQACgBAFAAQgBAEAEADQADAEABAEQAAAFAEANQAAAHgHAIQgGAKgCAJQgBAMAAALQgCAFgLAAQgFAAgFgDQgGgGgGgEQgFgEgGAAQgHAAgEAAIgWAAIgOgHIgVgFQgDAAgUgGQgWgMgLgEQACgHACgBQABgBAEgCQABgBAGgCQACAAAAAAQACgBAFgCQABAAABAAgASA02QgJAHACATQAAAYgHADQgKgDgDAFQgDADgDAAQAAADgDAAIgqAAQgCgLAAgGQAAgGgBgDQgEgCAAgCQABgCgBgBIgRgWIAAgYQADgCAEgBQAHgDALABQAQAAAFgEIANgLQACgCATAAQADAAAgACIAAATQgCAIgBAEQgIAFgCACgAeC6xQAAACAAADQAAAPANANQAMANAAAlQAAAfgRALQglAVgEAFQgHAGgDARQgFAbAAABQAAAAgHAEQgGAEgBAGQgBADgEAFQgCAFAAAFIAAATQAKADAeAAQAGABAMAVQALAXALAGQACACAXAJQAJAJAOAQQALAOAKAIQAFAFAJAGQAJAFAGAGQACACAKAIQAKAIABAAQARAAADgVQACgSgFgPIAAgSQA2ARAAhGQAAgYgOgOQgLgIgEgDQgGgFADgNQABgMgEgJQgBgEgHgMQgRgZgQADQgHALAAAWIgTAAQgHgQgSgLQgPgKAAgMQAAgHAOgaQAMgZAAgIQAAgTgMgVQgIgOgJgJQgOgPgHgGQgNgJgRABQABAEgDAHQgDABgBACQgBABAAAEAeH66QACgCAEgCAeH66QgCACgBACQgCACAAACIAAABQgEAJAAALEAFZgjIQAAgGAFgFEAFZgjIQAAgEABgBQAAgCAEgEQACgDAEgDQAEgFAMAAQAGAAAHAFQAGADAGgBQATgCANAIQACABAIAJQAIAIADACQADABAQAAQAIgBAAALQAAAKgOABQgTADgEAAQgIAAgDAAQgGgCgIgFQgMgHgGAAQgGAAgKAHIgfAAQAAgFgCgJQgDgIAAgFgEAJagmJQgDgDABgDQACgIAIAAIAVgCQAVAAAAAKQAAARgVAAQgMAAgHgDQgEgCgDgBQgCgCgBgDQgBgDAAgDIgBAAEgESghWQACgCAAgCQABgKAIgCQAGgBAOABQADAAALgHQALgHAFAAQAIAAAHAIQABACACABQABABAAAEIAAALQAAAPgCACQgCAGgPABQgPAAgHACQgGADgJAAQgIAAgCgCQgGgCgBgBQgCgDgDgGQgBgHgBgBIAAgEIAAgDQABAAABgBEgAXghPQACgEAFgDQADgDAEAAQADgBAEgDIAHgCQAEgDAFgCQAJgEAEAAQAKAAAKALQAJAJANgCQAFgBAQAEQAQAFAAAHQAAAJgQAIQgNAGgLACQgRADgFAKQgFAIgKAAQgIAAgGgEQgDgEgFgDQgGgEgHABIgCAAIgMAAQAAgRgEgGIAAgJQAAgDAAgCIAAgDIABAAQgBABAAACACx54QABgBADgBQACgCACgBQAKADgDgHIAKAAQALAAABAEQAAABAAALQAAAJgBACQgBAEgFACQgIACgNAAQgLAAgDgCIgBgBQgDgDAAgIQAAgFABgCQABgCACgBQADgBACgBgANf2OQAGgBADgCAMWx+QAEgEAEgDQARgPAKAAQAHAAAAAQQAAAIACANQAAATALAPQAFAGAEABQABAAAAACQABACAAACIAFAFQABABAGAFQAGAGAAAFQAAAHADAPQACAOAAAHQAAAKgEAHQgHALgHAJQgDAFgEAPQgCAJgMAAQgEAAgCgCQgEgEgDgBQgBgBgFgCQgCAAgDgDQgGgGAAgUQAAgKAGgMQAFgNAAgTIAAgPQgDgDAAgCIgCgGQgLgIgHgEQgfgRAAgIQAAgFAGgGQADgEAEgEIABAAQAAgDACgBQAAgBAAgBQACgHAFgFgAMPxyQABgBABgCQABgCABgCQABgCACgDACp5zQAEgDAEgCAGFuhQAFgBATAAQAFAAAHgBQAGAAAFADQAHAGAAAKQAAAPgYANQgMAPgCABQgDACgMAAQgbgCgNAAQgKgBgDgJQgEgLgFgBQABgEADgBQADgBAFgBQABgCADgBQADgBADgCQANgGAFgHQAHgKAOgDgAm7sRQgBgDABgCQABgYAPAAQACAAALAHQADADAJADQAKAEAIADQAEACAAAHQAAADgBADQgCACgBAAQgBgCgCAEIgCADQgDACgLAAQgFABgDAAQgGAAgBgDQgBgDgFAAIgFAAIgHgCQgCgBgBgCQAAgDgBAAQgBAAgBAAQgBAAAAgCgAcysrQAAAEgCABQgDAFAAABQgDAAgDABQgEAGAAAKQAAALAEAFQAIAJADAHQAEAJAEADQADACAKAAQAGgKAFgaQAEgUALgNIAAgSIgkAAQgCAAgEAFQgDAEgCAEQAAABAAABQgBACgBABQgFADgCACQgBABgBABEAnGgHiQAGACALACQANADgDAPIgoAAIAAgWQAHAAAGAAQgEgCgCgCEggwgllQgIgFgCgDQgJgKgCgCQgCgCgFgBQgLAIgEAIQgDAEAAAGQgBABAAACQAIAAAOAIIAkAAQgFgKgGgEgEghQgTkQAHgBALAAQABAAADAAQAFAAALgHQALgIACAAQAIAAAGAEIAAAWQgOADgLAAQABANgKAJQgJAIgKAAQgJAAgHgIQgHgHAAgJQAAgFABgDQACgGAFgDQABgBACgBQgHABgEACEgwPgpoQAHABAgAKQAAAzADAZIAAAaQgKADgLgOQgJgQgCgCQgQgUgCgEQAAgDAAgXQAAgOACgHQAAgCADgDQAAgCACgDQABgCAAgBQAAAAgBAAIAAADEguNgnMQADABAEADQAJAIAGADIAAAZIgTAAQgLgJAAgJQAAgGAFgKQABgDACgDgEglqgmBQAIAHANACQAKABAAALQAAAFgCAFQgCADAAAEIgSAAQgCgHgJgEQgLgEgDgDIAAgWIAOAAQABABABABgEgwNgpsQgBADgBABEgwQgpdIAAgIEguugexIAAAkQABABAEABQAEADACAGIAWAAIAAgWQgIgLgFgGQgFgFgFgCQgCgBgDAAgEgs4gV0QgGADgBABQgCABAAALQAAAGAHAHQAHAIAMAAQAAgFADgJQAEgJAAgEQAAgFgHgPQgNAEgDAGgEASpAj3QABgCACgCQADgDAIgBQADgBAIgBQAKgCAGgDIATgNQAFgFACAAIAHAAQAEgCAJAAQAKAAAGACQAAAEACABQAAABADAAQABgBABACQACABAAAFIAEADQADADAAAGQAAAGgLAGQgGADgIADQgNAFgLAQQgCAFgGAIQgEAIgGAEQgDAEgDABQgBACgCAAIAAAEQgBABgEACQgEABgCADIgLAAQACgIgDgMQgEgPgCgIQgCgGgDgCQgCgBgGgBQgGgBgCgBQgDgCAAgFQAAgDABgBQACgGAHgCQACgBAEAAEAXGAomQAAAHACAJQACAIAAAHQgCAIADAFQABACAKACQAQACAUAVIAhAAIAAgJQgEgHgCgFQgFgHgDgDQgGgEgJgFQgIgFgEgEQgQgPgDgHQgFgVgCgEQgIABgGAGQgCADgBAEQgCAFABAGgEAXHAobQgBAEAAAHIAAAA");
	this.shape_5.setTransform(387.8,301.8);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#00CCFF").s().p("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");
	this.shape_6.setTransform(387.8,302);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_6},{t:this.shape_5},{t:this.shape_4}]}).wait(1));

	// borders
	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f().s("#666666").ss(1,1,1).p("EAMeg4PMhPkAAAIloAAMAAABYNIAAYSMBemAAAIMXAAMAmgAAAMAAAhwfg");
	this.shape_7.setTransform(465.8,360);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#666666").ss(1,1,1,3,true).p("EA0lgDvIAAgBQAEgSAAgMQAAgPgCgFQgCgIgJgPQgGgRgCgCQgEgIgKgNQgGgGgbgQIgHgFQgEgCAAgBQgBgCgCgCQgHgHgBgCQgBgCAAgHQAAgKAEgHQACgHAFgEQAGgGAGgTQAHg0AGgPQABgCAEgCQADgDABAAQACgLACgGIACghQAIgPAFgMQAKgYAAgOQAAgVgFgIQgPgVgFgFQgOgPgGgPQgHgRAAgEQAAgBAAgQQAAgSADgGIAIgHQAAgHADABQACAAABgBQACgEAAAAQATgZACgBIAHgMQABgFAIgFQALgJAPgKQAIgFAPgLQAEgCAFgIQAGgIAHgHQABAAAKgIQAEgEAAgGQgGgOAAgEIAAhFQAAgKgIgIQgHgGgHgDQgMgHgIgEQgQgIgMAAQgSAAgHAEIgFACQgBAAgDADQgFAFgFAFQgIAFgTARQgMAMgIAAQgWgEgIACQgJADgDACQgFAFAAAKQAAAGAIAJQAHAKAAAFQAAAJgFABQgCAAAAADQgBADgBAAQgDABgDAEQgCACgFAJIgSAAIgQADQgCAAgPAKQgGAHgGAEQgJAFgIAAQgKAAgCgBQgEAAgDgGQgDgEAAgIQAAgJAAgGQABgTgCgGQgBgCgEgDQgEgCgBAAIgHgDQgDgEgCAAQgTgBgGgCQgEgBAAgJQAAgNAAAAQgEgUgDgHQgFgOgMAAQgJAAgDAFIAAATQAAAZAHAHIAEAEQACACAFACIADADQAHACABAAQAGAFANAMQAHAFAMAPIAAAUQgGgCgKAAQgPAAgEgDQgNgKgMgMQgCgCgagPIgOgIQgKgDgFgCQgKgDgEgCIgJgEIgHgFQgEgEgEAAQgEgCgDgBQgBgBgIgKIgLgKQgEgGAAgBIgJAAQgLAAgIgBIgCgBIAAAAQgDgBgDgBQgJAAgGAAIgDABQgEAAgDACQgHACgIAFQgDADgTAIQgPAHgGAHQgVAXgKAOQgaAggQAPIgOAMIgLAHQgCACgHAGQgLAJgHAJQgKAJgDAKQgFAKgDAUQgDARgFAJQgFAHgKAHQgGAFgDACQgHAFgEAAQgJAAgWgKQgWgLgJAAQgQAAgHARIgKASQgDALgGAFQgOASgGACIgFACQgEABgCACQgCADgNAAQgLAAgHgDQgHgDgHAAQgPAAgIAGQgLAFgPACQgzAFgCAAQgsAAgIADQgDACgEAFQgFAHgJAFQgIAEgIAHQgEAFgFAAQgEAAgBAAQgCgCgCgBQgDgCgIgCQgCgBgDgCQgCgDgEAAIgOgBQgTAAgMAMQgJAJgEAAQgCABgPAAQgRAAgEgBQgFgCgegOQgLgGgLgEQgNgEgJgEQgJgFgOgKQgHgFgPgSQgHgHgPgNQgRgNgFgFQgGgHgKgSQgKgRgDgDQgagggMgUQgCgFgDgEIgFgFQgJgEgBgCQgBgCgIgDQgKgDgFgEQgBgDgCgDQgCgCgBAAIgDAAQgNgFgDgCQgDgDgRgEQgDgBgYgFIgLgDQgHAAABgCQABgDgIgCQgagNgBAAQgTgJgFgCQgLgHgMgCQgCgBgLgGQgCgCgDAAQgBAAgHgGQgagZgOgHQgSgNgJgCQgJgDgOABQgoACgOgIQgPgJgDgDQgCgCgRgEQgFgBgVAAIgOAAQgBAAgCAAQAAAAgCAAQgHgBgGgCQgGAAgEgBQgHgBgEABIgSAAQgMgEgJAAQgNAAgGAFQgCABgKAOQgPARgBACQgBADAAAWIADBUQAAAMgDAHQgDAEgRATQgFAEgEATIgFAOIAAAEQABAEgEAAQgFAAAAAZQgEACgBAAQAAABAAADIAAAFQgEAAgCACQgFAFgLAFQgNAFgLAAQglAAgCgDIgBAAQgaAAgjARQgLAAgEACQgGABAAACQgFgCgDAFQgGAFgIAEQgKAGgCAAQgHAGgqAYIgWAKQgdADgEAAQgRAAgCgBQgQgOgFgDQgWgPgTgHQgEgBgUgCQgPgCgHgGIgLgGQgFgDgGgGQgCgBgCgEQgBgBgEgBQgFgDgEgCQgagNgMgNQgKgLgPgdQgOgYAAgbQAAgNgIgHQgIgHAAgKQAAgOAGgFQAAAAADgDQACgBAAgCIAAgMQAAgQgFgGQgHgHgQAAQgSAAgHADQgKAEgDAAQgDAAAAAIQAAAFADAGQACAGAAADQAAADgBADIgEAGQgFAFgLAAIgTgCQgCAAgDgDQgDgCAAAAQgDgCgHAAQgBAAgKgOQgLgOgBgHQgOAEgGgCQgBAAgOgJQgGgEgKggIgHAAQgCAFgCAMIgNAAQgEAAAAgEIAAgDQAAgCgDgBQgDAAABgHQACgFgCAAQgDgBAAgDIABgCQgBACgCgDQgBgEgBAAQgFgIgJAAQgGAAgCABQgBABgCAGQgDALgBADIgSAAQgFgDgKAAQgOAAAAAIQAAAHABAVQgDATgCADQgEAEgLABQgKAAgDAAQgHAAgMALQgKAIgFAIQgDAFgEAFIgHAFQgIAHgCACQgDACgIAAIgQgCQgGgEgBAAQgJgEAAgEQAAgCACgFQACgGABgBIAFgDQACgEAGAAQADAAADgBIABgDQACAAACgDQAMgDABgGIgCgCQgKAAgHgCQgOgEAAgKIABgKQAUgCAlgDQgBgHgGgFQgGgFgGAAQgGAAAAAFIgRAAQgWACgBABIgVANQgMAGgNgBQgLgBgNACQgQADgLACQgGAAgEAFQgEADgBAFQgDAHgFABQgBABgMAAIghgEQgQACgHAAQgFAFgDACQgFADgIAAQgMAAgGgIQgIgJAAgNQAAgFABgCQACgBAFgFQAHgOAIAAQADAAAMAFQANAEAEAAQAIAAAJgGIALgPQADgDAFgNQAEgJAFgBQAAgBABAAIALACIACAAQABAAAEADQADADAAAFQAEAFAEABQABAAAIAAQAGAAAGgDIANgDQAJAAAWgEIAZACQAGgBAFgEQADgDAFgFQADgFAAgGIAAgFQAAgCACgCQACgBAAgBQACgKAMgJQAFgEAVgGIAjgFQADgBAJgDQAFAAAFgFIAFgMQAAgGgCgBQgBgBgJAAQglAFgIAAIgmgBQgGgBgNAEQgOAEgCAAQgIgEgEAAIghAAQgJAFgFADQgNAFgGAAIgwAAQgagIgJADIgPABQgDAAgEgCQgEgCgBgBQgLgGgEgCQgFgDgHAAQgIAAgGAHQgIAIgEAAQgDAAgCgCQgCgCgEgCIgGgEQgEgBgBgEIAAgEQgEAAgCgFQgBgFgBgBQgCgCAAgOQAAgMABgDQADgGAMgDIAKAAQAEAAADgDQADgFADgFQAAgBAHAAQAHAAACABQADABAFAFQAKAJANAAIATgEQAJgDABgJQAAgHAAgEQAAgGAEgDQAHgIAIAAIAAgHIgIgLIgLgLQgIgGgVABQgHAAgGgGQgEgHgCgBQgOgRgKAAQgGAAgCABQgCACgEADQgBAAgJAHQgBABgHAAQgQAAgLgIQgLgKAAgMQgCgKAAgFQgBgJABgFIACgdQgHAAgGgGQgEgEgCgCQgFgFAAgEQAEgLAAgDQAAgSgPgCQgZgEAAgKQAAgFABgBQABAAAHgFQACgCAGgGQACgDAGgCQARgLAVgFQAPgFAEgXQABgKAAglIAAgmQAAgEgDgFQgDgEABgEQgDABgCgBQgDgBABgDQAAgBgJAAQgTABgLAAQgTAAgLgIQgEgDgBgGQgDgHgDgCQgGgIgEgDQgGgGgEAAQgCAAgHAKQgHAKgKAAQgIAAgHgIQgGgHgBgJQAAgTAAgFQgCgJgKAAQgFAAgBABQAAAAgDAFQgEAEgHAAQgGAAgCgCQgBgCAAgHQAAgGAEgDQADgEAAgDIgDgJQgOAEgGADQgLAFgGAJQgGAKgIAGQgHADgDABIgMAEQgHAAgPgFQgIgEAAgEQAFgKgGgIQgBgCgBgCQgEgEgCgBQgLgNgPACIgKAAQgEgEAAgEQgBAAgHgFQgGgFgCAAQgFAAAAAAQgFgDgGgDQgKgEgCgBQgBgBAAgGQAAgGAEgGQAKAAAFgBQAAgRACgEQACgEAIAAQAIAAAFACQAHAGALACQAAgFAFgFQACgEALgHIANgLQAGgJAAgJQAAgOgNAAQgLAAgFAJQgGAIgFAAIgGAAQgCAAAAgDQgDgIAAgDQgEgSAAgKQgCgeADgOQAGgbAYAAQAJAAAEAEIALALQADAEAEAIIAHAKQABADADAEQAAABAFADIAHAIQADAGABALQADAFAGAKQAFAIAAAIQAAAHgEAFQgFAEAAAGQAAAFANANQABADAFAGQAHAHAGAAQADAAADgEQACgCAEgIQAIgSAIAAQAEAAAJADIA5ACQARAAAOgHQANgHAjABIAAgJQgFgJgLAAIgWgDQgIgDgFgFQgDgCgFgHQgEgEgFAAQgXAGgDAAQgKAAABgFQABgOgBgFQgCgGgGgDQgFgDAAgIQAAgFADgEQAEgEAAgDIgBgJQgfACgKAAQgRgBAAgWQAAgKADgFIAFgTQAFgBAIgIIASAAQAFAAAPgMQADgDAFgCQADgBAEgCQAFgDAAgMQAAgRAAAAIAYAAQAGABACAEQABADACAGQABAAACgDIACgDQABAAAAgDQAFAAACgEQAAgBABgGQAEgCAAgCIACgFIABgOQAAgJAAgBQgBgFgHAAQgFAAgCABQgCAAgEAGIgJAKQgCABgIAAQgIAAgHgGQgGgGgFgBQgJABgFgCQgMgDAAgNQAAgHAEgEQAFgFACgIQABgKAAgcQAAgWgPgJQgBgCgEABQgCABgBAAIgGAAQgCgCgBgBQgLgIgCgDQgDgEAAgGQABgIAAgBQgBgFgCgDQAAAAgIgFQgFgEgJgEQgHgCgDAAQgFgDAAgFQAAgEABgBQABgBAEgCIAMgFQAAgBADgCQADgDADAAIAPgBQADgCAEgEQAFgGABgFQAAgBACgEQAAgJAEACQABABAAgHQAAgFAFAAQAEgEAGgGQABgBACgHQACgFAAgLQABgIADgCQAEgDARgPQARgPAAgIQAAgHgCgBQgCgCgLAAQgIAAgTAFQgdAIgJACQgcAGgLADQgSADgQAAQgYAAgOAEQgJACgFAEQgIADgEACQgVANgHACQgHACgcAAQgeAAgHgDQgPgEAAgUQAAgPAFgHQAHgPADgPQAIggAAgaQAAgTgCgHQgFgIgBgDQgBgFAAgJQAAgCABgCQAAgHAFgGQAIgTAOgWQAHgOAJgEQAbgOAEgBQACgBANgEQADgDAFgOQAFgTAFgKQASglASgIQAdgPAUgVIAWgaQAJgMACgCQAGgFAKgDQACAAACgCIADAAIAYgDQAIgCANgEQALgDAKABQAOABAQgIQAHgEAKgBIAMgEQAHAAAHADQAHACASAAQARAAAFADQAWAKABAAQANALALANQANAQABAAQADACANAAQAQAAATgEQAFgBALAAQAFAAAKgEQAEAAALAIQALAIAGAAQAKAAAXgTQANgGgCgIQAAAAAAgBQgBgOgCgHQgCgDgBgBQgDgHgGgCQgFgBgCgBQgUgNAAgZQAAgKAEgCQADgCALABIAeAAQAGAAATAAQARAAAFADIAOAJQANAEAAAHQAAAKgLAHQgLAGgCABIgOAHQgGAEgBABQgBABAAAGQAAAIADABQAHADAFAFQAGAHADAEQABAAAJAAQAEAAADgCIAIgFQADgCAIgHQANgJAgAAQAEAABYADQAPAAAfAGQAgAFALAAQAKAAADgBQADgBAIgFQACgCALgEQADAAACgBQADgBACgBIALAAIADAAQAFADAFABQAEAAADABQABAAABABQAFAEAMAAQAEAAAKgEIAMgCQAIAAADADQADADALAAIAOgCIAIgEQADgCAFgIQAGgHAHACIABgBQgHgQgJgFQgIgEgPAAIgMAAQgDADgDAAQgCAAgLgLQgNgPgCgBQgNgJgBgCQgDgCAAgNIAAgMQAEgGACgCIAIgHQABgCAHgBIAWgLQALgDAKAAQAHAAANAEQAMAEAIAAQAIAAAMgGQAMgGAJgBIAsgFQAFgCAKgGQAKgEANgBIAQgGQAMgFAKAAQAIAAANAFQANAEAGAAQAJAAAGgEQAHgDADAAIAgAAQAKAAAYgFQAEgCAJABQAJABAFgDQgCgIgOgGQgFgEgGAAIgPgBIh4AAQgMAAgKgKIgQgMQgLgHgnADQgQABgBgOQgBgTgDgDQgCgCgPgJQgNgKgIgJIgGgIQgDgFgEgCQgIgEAAgBQAAgBAAgKQAAgKAGgZQAHgYgDgOQgCgKAIgKQABgDAIgIQAHgLAHgCQADgBAOAAQAMAAADABQAJAFAFABQAFACAbAAIArAEQAoAEATgBQAPgBAfAHQAcACAQAFIAOAEQAPAHAHAAIAiABQAWAAAUgDQAggJAGgGQAJgLAQgCQAHgBAaAAQAVAAAGAFQAQANAKAGQAXAMAOgCQADAAAaACQA5AAAFAEQAQANADABQANAEAOAAQASAAAHgDQABgBACgBQAEgBAFgCQADgBAEgCQACgBAKgBQAEAAAGAAQAGAAADgDQAEgDADgBQAWgFAEgCQAUgKAUgFQAGAAAGgCQAFgBAFgEQAFgGAAgOQAAgiAGgPQALgaAeAAQAHAAARgFQARgHAGgGIAWgSQADgCAGgHQAEgEADgBQAUgMAWgQQANgNAEgCIAagOQAKgGATgJQANgIAKgDQAFgBARgFQAQgGAFgGQACgCAQgNQAOgMAFgDQALgJAbgNIAUgLQADgCAEgJQADgCAAgCQAAAAADgCIAEgDIADgCQAFgCAEgEQAEgDAGgLEA0igDfIgCAQQgCANAEAaQAAAUAAACQAAADgLASQgLATAAAVQAAAMABABQABACAJAPQAFAIADACQABACABAFQABAFACAAQADABADADQAAAAAFAJQAFALAEAIQAGAOABADQAAADAAAKQAAAFgEATQgEAQgBADQgDAFgUANQgJAGgTASQgKAPgBABQgJAGgCADQgBAFgCADQgCACgUATQgPANgHAWQgCAGgDAbQAAABgEAHQgCAEAAAFQAAADgCAMQgDAOgCAHQgCACgCADQgCACgCAIQACAFgDAFQAAABgDABQgCAAgBADQgBAFgFAHQgGAIgGAMQgQAZgHANQgNAWgFAXQgGAZgGAfQgEAVgKAPQgCADgLAdQgBABAAACQgBAAgCADQAAAJgIALIgBAAIAAAAQgMANgEAEQgIAIgEAEQgIAGgCAIQgEAMAAADQAAADAAAJQAAAHAEATQAAAOgWAZQgDADgDAJQgCAIAAAFIAAATQAAALgGAHQgCADgNAKQgZATADAZIAAALQgCAHgFAAQgBACgBABQgBACgCAAQgBABgBACQgBAEgBABQgIAFgRAjQgFAJgCAQQAAAKgDAZQAAACAAAXQAAAQgFAJIgJAWQgEAJgDAIQAAAGgCAOQgBAGgCAWQAAALgEAJQgEANgQAaQgMAYAEAZQACARgDAKQgBACgBACIAAAIQAAADgEAIQgBAMgIAKQgDAEgCAFQgDAHgBADQgKAPgCAFQgJAUgBACQgEAJgCADQgDAGgFAFIAAAAQgBADgCACQACgEAAgBIABAAEA0lgDvQgCAJAAADQAAACgBACQAAgKABgCQABgCABgCgEA0egDcQADgBABgCEAw3AI0QgBACgCAEQgEAGgBAIEAubAsEQgBAFgBAHQgCALgDAPIgJBbQAAAGgEANQgFAQgCALQgDATgDAIQgCAGgGATQgDAIgHAKQgGAKgBAFIgPAmQgDAEgFALQgEALAAACQAAAVATAAQAJAAADgFQAFgIAIgJQACgFAMgCQAEgCAIAAQAJAAAJAJQAIAJAMAAQAOAAASgKQASgKAGAAQANAAAYAUQAMALAQANQAEACASAEQAPACAEAEQAKAKASAOQABABAHACQAFABADAGQABABABAHQACAFACAFIAUAoQAAACAFADIACAGQACAGAEAGIAHAPQACAFACAJQACAHAFAJIAQAiQABACAIAMQACAEAAAHQgBAFAEAEQADABAAAGQAAAEABAAQACgEABAHQABACAAAEIAOAUQAKAMATATIAWAXQAHAIALAUQADAEAJAJQAHAJACAFQAAADADAMQABAIAEAKEAWOgyEIAAABQABAAAIgEQAIgCALgDEADlg4JQgCASAJAOQACACAEADIAEAIIABACIABADQAAABADABQAFABgDAFQAHAIALAWQALAXAEAGIAXAdQAEAFALAJIALAOQABADAFACQAFADACAEQAEAIAHADQAHADAZAIQAYAGAUAJQATAHARALQAEABAEAFIAHADQABABAIgBQAIgBgBADQgBAEAFAAQACAAADAAIAIACQAKADAGAEIAJAPQAHAGAIACIAkANQAKAEAYAEQAQADACABQAEACAAAKIAAAHIgBABQABACgBACQgCAEgCABQgBACgBADQgCACgBACQgCADABADQAAAPgEAJQgCAGgFAPQgDALgEAEIgCAEIgDAAQAAABgCAAQgDAAAAACIgBAAQgOAFgNAGQgNAEgJADIgLAGQgGADgHAAIg0AAQgPACgCgLQgDgmgEgHQgLAAgDALQgCAFgCAJQgFAHgCAAQgFAAgDAAQgJAEgIAAQgUgEgIgBQgNgHgLgDQgdgHgfAAQgYADgMgBQgLgBgHADQgHADgGADQgNAEgOAOQgLAKgDABQgFADgMAAQgQAAgUgHQgTgHgPAAQgSABgIAAIgWAAQgFAAgBACQgEAEgHAEQgHAFgEACQgFADgEAEQAAABgJARQgDAFgIAZIgNAdQgFAIgFADQgGAEgEADIgHAHQgCAAgCAEQgEgBgCACQgBACgBACQgBADgEAAQgBAAgDAGQgDAHAAABIgPAdIgFABIgEAEQgEACgHAAQgIAAgFABQgXAFgCABQgRADgGAEQgIAEgFAPQgGALgKABIgOAAQgEgBgFAFQgBABgLAEQgKADgDADQgGAFgKAKQgNALgHAGQgHAFgMANQgNAPgEAEQgNAIgKAMQgMARgEAFQgMAKgEAEIgNANQgBAIAAgBQgEgEgCAFQgDAGgBAAIgMAIQgHADgDAAQgMgBgCAHQgQAfgIAQQgCAEgMAMQgSAOgCADIgIAAIgCgHQAAgFACAAIADgFQAEgDgBgIQAAgVACgCQAFgOAFgGQADgFAGgEQACgBAAgGQgFgYAAgEQgCgeAAgDQAAgNABgDQABgCALgHIAIgJQAFAAACgCIADgFQAEAAAAgEQAHgDAVgJQARgHAKgGIAFgEIAGgHIASgNQAIgEAIgDQAFgDAJgBQACAAAcgIQAcgLAAgPQAAgGgFgHQgFgIgEAAQgJAEgIAAQgKAAgLAEQgEAAgVABQgOABgFAFQgIAIgHAEQgIADgMgBQgtAAgFAAQglABgQgBQgHABgEAAQgGgBgFgGQgIgEgFgIQAAgBgCgBQAEACABAAIAIAKQABAAABACQADABAFAAEAKKgy8IgDADQgDAIAAADEAAFgtyQAFABAGgBQACgBABAAQAIgCALgGQABgBAFgFQADgDACAAIAkAAQAGAIAAAFQAAAOgFAEQgCABgPAEQgMABgGABQgNAEgEAAQgIAAgIgJQgLgLgCgBgEAAFgt2IAAAEEAIBgsUQACAAABAAQAFAAADAAQAEABADACQAHACAGAAAVlwfIAIAAQACACADABAkz3dQgDAAgCABQgBABgGACQgEACgBAAQgBABAAALQAAAUAQAEQAKADAdgEQAPgCAMANQALANAMAAIAIAAIAEgEQABgEAEAAQABgDADAAQADgCABgLQAAgCADgBQABgCADAAIAZgIQAOgFAAgBQABAAAAgKQAAgNgRgJQgHgCgBgBQgEgCAAgCQgBgDgCAAIgDABQgBgBgEAAIgLAAIAAAMQAAAEAEADQAAABADAJQgLAAgFABIgLAAQAAgIgDgHQgGgNAAgBQgQgJgJAAQgIAAgIAIQgNAKgDACQgMAGgDABIgBAAQgDgBgDACgAi91PQgFAEAAAEQAAAGAFABQABABAJABQAEAAANAGQADgCAAgHQAAgFgEgDQgEgDgBgCQgFgFAAgBQgEgBgCAAAi91PQAEgFAGgBIgBAAQgGAAgDAGgAi+x2IAAA1QACACAAADIALAAQAGgEABgHQABAAAHgDQAOgHAAgIQAAgFgEgBQgFgDAAgCQgCgBgDgEQgDgGAAgBQgCgNgBgDQgDgIgIAAQgEAAgBADQAAACgDACQgCAAgBAAgAi7yBIgDgBIAAABAi7x2IgDAAACcugIAAAKQAAAMAIAIQAMALABACIATAAIAAgYQgCgBgCgGQAAgIgBgDQgBgGgEgFQgCgCgHAAQgHAAgFAFQgBACgBAAQgBABAAAAQgDADgDABgACiukQgEACgCACIAAAAABowXIgMgBAgWw0QgDgCgOAAQgLAAgDACQgGABgDAEQgJAJgJAAQgNgFgJAAQgKAAgDAEIgJAFQgIACAAABIgDAEQgEADgCAFQgBABAAABQgCAFAAAHQgBALgDADQgBAAgJAAQgNgDgDAAQgIAJAAABQgEAFAAAHQAAADgDAIQgDAHAAADQAAAHAIAKIALAAQgCgMAHgNQADgHAGgDQAEgBAHgCQALgGARABQAKAAABgJQAAgIABgCQAJgHAUAAQAKgBAQgGQAIgFAQgGQAGgEAEgDQACgBAAgJQAAgLgFgDgAhmunQgGAAgEAFQgDADAAAHQAAAEAFADIAIAEIAMAJIANAAQACgCAAgHQAAgGgCgBQgFgEgBgBIgBgEQAAgCgEAAIgGgGQgGgCgCAAgAgctXIABAAQAAgCAAAAQAFgBADAAQAMAAAAABQACACACARQABAGAHADQAKAEADADIAAAVIgaAAQgJgGAAgBQAAgJgCgBQgDgCAAgFQgKgDgDgCQgFgDAAgKQAAgCAAgDQABgEACgDIABAAQACAAADAAQAAAAABAAgAgetXQAAAAABAAIABAAACvsHQgJAGgCAEACvsHQABgBACgBQAAgBABAAIABgCQABgBADgCQAGgDAMgEIAVgLQAMgJAJAAIAbgCQAEgBAHgFQAFgFAEAAIAWgHQADgCAGgFQAGgEAEAAQADAAAFAHQADAGAAADQAAAHgFAGQgDADgDAEQgFADAAAEIAAALQAAAJgEADQgEACgDADQAAAAgIAHQgCADAAAFQAAACAKAEQgBAGgIAIIgMAMQgLAHgCAGIgCAIQAAAEgCADQgCADAAAHIACALQgBAGgEACQgFABgBAAQgUADgHAMQgDADgJAHQgJAFgDAFQgDADgLAWQgEAFgEAAQAAAFgDACQgEAAAAADIgEADQgEAAgDACQgZAKgKAAQgMAAgCgDQAAgIAAgJQAAgKABgDQABgBAHgLQAEgFAAgWIAAgSQAAgEgIgHQgOgOAAgIQAAgIAEgCQACAAAFgBQAEgBAJgIQAJgKACgMQABgPAKgJQAAAAAAgBQABAAAAAAQAFgHAFgDgAA1r7IgGAAQAAAAAAABQADgBADAAgAAvr6QgDAEgBAAQgBADAAAFQAAAKAIAFQAHAHALAAQAIAAADgEQABgDAAgIQAAgMgLgFQgDgDgEAAQgEgBgFABAhFpHQgDADAAACIgFASQAAALAMAAQAKAAADgMQAEgOABgDIAAgPQgDgBgHAAQgFAAAAABQgBAAAAABQgBAAAAACIAAAAQgCABgCADQgBABAAACgAhApOQgEAFgBACAhKoMQgBABgFAEQgDABgBACAhKoMQgCAAgBABQgGAFgBACQgBABgCABQgCAFABAHQABAEAAADQAAAFgGAFQgGAFAAAAQgCAFAAAUQgBAIgFACQgIACgCACQgDACgDAFQgEAGAAAFQAAAIAKAMIAHAHIAABAQACAAACACQAKAAAAgTQgBgEADgEQABgFADgBIAPgHQAGgFAAgCQABgBAAgHQAAgFgEgFQgDgFAAgEQADgNAAgKIgCgaQAAgFAEgHIAGgLQAAgJAAgFQAAgMAFgBIAAgUQgEgCgGAAQgDAAgCABgAjPlPQACAAAJAAQAGAAADgCQAAgBAAgCQABgDACAAQACAAABABIAEgBQAFgGAEgBIANAAIAAAMQgHAJgBABIgNADQgCAAgDACQgDADAAAAQgEACgGACIgLAAQAAgFgDgHIAAgHQAAAAABAAQAHAAANgCEAstgQJIAFgBQAFAAAFABQADAAADACAeSi5QANAAAWAAQAMgBAJgHQAFgFAMgKIAdgWQADgDAJgCQAIgDACAAQAGgCAQAAIA3AEQAQAAAMgTQAMgSAFgKQACgEAAghIAAgIQgDgEADAAQAEgBADgCQAGgFAIAAQAIAAABACQACABAGAFQALAHAFAAIAyAAQAGAAAPAEQARAEAJABQAQABAdgBQAmAAACAAQASgBAHgEQAIgGAQgDIAQgIQADAAAKgEQAFgBALgDQALgDAEAAQABAAAOgEIAOAAIBHgZQADAAAQgSIAMgLQAGgIAFgDQABgCAGgCQAHgDgBgCQgCgDAQAAIAfgDQAQgBAGgLQAFgSAMgGQAMgJApAAQAQAAAFACIAAAOQgJAMgEACQgDAAgJADQgJADAAABQgGACgLAJQgHADgCACQgGAIgDACQgNADgHACQgNAFgFAFQgbAZgMAMIgSASQgRAAgGADQgaAPgLARIgKAPQgPAMgCAFQgHAIAAABIgCALQgCAGAAAHIAAAKQAAAMABADQAAAFAFAHQABADACALQAAABAEADIAEAFQAFAFAHAIQAFAHAIAPIAAAdIgWAAQgTgJgJABQgMACgQAAQgLAAgEgBIgHgHQgDAAgDAAQgIAAgOANQgOARgGAFIgDAAIAAAFQgBAAgDAAIgFAMQgPAJgFAEQgCAAgHAFQgHAFgCAFQgJAMgHACIgaAFQgDABgDACQgEAFgBABQgDACgEAFQgHAKgRAAQgUgCgHACQgSAAgJABQgQABgIAJQgFAHgMAGQgQAJgDABQgFAEgDAGQgFAMAAAAQgDAEgTAAQgIABgFAAQgKAAgDgFQACgGgQgLQgKgHgNACQgTgFgHgBQgBAAgYgEQgOgBgFgKQgEgHgOgEQgFgFgGABQgGgDgFAAQgogFgFgCQgNgDAAgJIgCgVQgBgNgIgMQgKgPgDgHQgHgOgHgFQgBgEgDgCIgEgDQgBgCAAgIQAAgKABgDIAIgFQABgDABgJIAAgNgAeCi3QAEAAAMgCEgcwggVIAAAJIATAAIANgDIAJgIQAEgEAIgCQAGgCAEgFQADgGAEgBIANgFQADgCAEgHQAEgIAAgIQAAgGgCgCQgCgCgFAAQABgIgDgOQgDgQAAgGQgIgBAAAFIgLAAQAEgMgHgNQgHgLgGAAQgEACgFABIAAgeQAEgNAAgEQADgMAAgEQABgOAJAAQAFgBAOABQADgUAAgCQADgLAIAAQAKAAAHAFQAGAEAHAKIAEAGQABACAAACIAFAAQACAAAEADQAGADAHABQAIABAKAGQAHAFgCAOQAAAIAEALQAGAMAAALQAAAGgEAEQgDAEgFAAQgDABgCABQgSAOgCAAIgCgCQACgXgQAAQgLAAAAAWQAAAiAaAAQAKAAAQgMQAKgGAJgJQAFgGAGgBQAMgEAEgCQAHgFAAgHIACgVQAAgLgDgGQgFgHgFgGIgIgPQgIgMACgGQABgKgGgJQgIgKgDgEIgGgDQgBgCAAgDQAAgCgFgBQgDAAAAgIQgCgKgBgCQgEgEgEgDQgEgCgFgCIgFgEQgEgBgCgGQgLgdgDgFQgGgGgJgFIgRgHQgIgNAAAAQgDgFgDgDIgGgIQgEgXgGgKQgMgKgBgDQgCgFAAgPIgFgRIgHgOQgEgEgJgFQgIgEgIgJQgEgEAAgNQAAgPgEgGQgBgGgCAAQgFABAAgDQAAgEgBgBQgFgBAAgCIgHgGIgagZQgJgIAAgBQAAgEAAgCQgEgGAAgMIAEg6QABgGAGgDQAEgDAAgKQgBgKAAgEQABgGADgFQAEgJAAgBQAFgRACgGIAAgLQgGADgOgKQgFgFAAgSQAAgLACgFQADgFAAgCQAAgBAEAAQABAAAAgDQADgCADgBIALgCQAQAAAJgEQAFgDAKgGQANgGACgCIADgGQAFAAAEgFQACgDAEgHQAIgOACgCQANgJAFAAQAOAAAHAZQAAAXgHAOQgJAOgIAEQgFACgGgBIgFgBIAAALQANANAHAFQAEADAJADQACAFADACQAAAdAUAJQACAAAFAIQAFAGAIAEIANAGQAAAAAHgBQAFgBACACQANAGAXATQAEACAJAFQAJAGADAFQADAHALAPQAGASABAlQAAACAIAUQADAJACAQQADABAFAFQAFAFAFAAIAXgCQALAAAOAEQAJACAMAFIAOADQADABAJAHQABABAYABQARAAABAAQALgCAAgIQAAgGgGgCQgGgDgEAAQgOgFgGAAQACgJAAgEQAAgHgMgEQgFgDgBAAQgCACgEAAQgIAAgKgHQgKgIgDgCQgNgJgHgDQgCgBgFgEQgFgFAAgDQgFgNgBgDQgLgPAAgCQgCgMgDgHQgDgEgHgKQABgCADgDQADgDADgBQAGgDAGAAIAdAAQAbAAAEABQAEABAUAOQABABAFAIIAFAFQAIALABAEQAHARAGAHQALAOAMAJQAEACABADIADAIQABAFAAALQADAKAPAMQAGAFAHAHQAFAGAFAAQAHAAAFgDQACgCAGgGIAIgHIAAgKQAAgKgJgHQgJgGACgOQgCgPAAgHQgBgHgKgJQgEgHgDgCIgEgCIgVgSQgHgGgMgFQgNgFgGABQABgEgDgHQgGgKAAAAIgHgKIgCgMQAAgCADgIQAFgDgBgEQACAAADgEQADgDAHAAIAngCQANAAAEACQAEADAJALQAGAIAGACQADAAAMAFQALAAAaADQAFAAASATQACABANAXQAAAAgBADQgBACAFAAQACAAAAABQAAACAAAAIACADIARABQAEAHAHASQAGALAEADQADABAJAAIAMAAQABgBAAgIQADAAAFgBQAEgCAAgGIAAgFQgCgBgCgDQgCgDgCAAIgCABQgIgEgEgDQgGgFgBgEIgDgNQgBgEgGgHQgDgEgCgIQgEgOgMgIQgKgCgFgCQgHgMgCgCQgGgGgQgIQgSgDgIgEQgGgDgEgGQgHgHAAgCIAHgHIAAgMQAAgOgEgDQgCgEgKAAQgFAAgEAGQgGAHAAACQgCAOgCAHIgLAAQgIgIgEAAQgCAAAAgBQgCAAgDgDQgCgGgDAAQAAgGgBgBIgFgEQgHgFgCgBQgBgCAAgDQAAgHAIgHQAHgHAAgEIAAgWQgMgBgIgIQgKgMgEgCQgVgKAAgbQAAgQAEgFQAAgCAGgDQAGgGACAAQAQgGAJgEQADgBAPAAQAMAAAHADIAQAJQAFAFAOAFQAFABATAAQAbAAAMgHQAHgFACgDQACgDAGgLQACgCAJgCQADgBAHAAQAFgDAFgCQAEgDABgJQAEgRAGgIQAEgFARgNQAIgIAMgDIApgQQAMAAgCAeQABAFgBAKQABAIAKABQAYACAvAAQAAgDAJABQAMABAEgBQADgBAEgEQADgEADgCQATgMAOgGQAHgEALgHQAFgCAEgBQABgCAFgGIAGgDQABgCAAgNIgCgWIAAgLQAFgFACAAQABgBABgDIAEgEQACgDACAAIAEAAQAJAAADAOQAEANgBAPQgBAQABAGQABANAKAGQAPAJArABIBAAbQAPAFAPAAQASAAAKADQAFABAEACQALABAPAEQAOADAVgBQAVgCAEACIAFACQACAAAAAEIAIABIAOAHQADACAAABQACAAAAAFQAAAHADAEIAMAFQAbASAAABQAAADgFANIgCALQAAAKABACQAAABABACQAAACABACEgMFgs/QgDADgBACEgMFgs/QAAAEAAAGQAAAPAAABQADADASAKQAKAHAEAEQAGALAFAAQAPAAAPgLQAPgLAAgLQAAgFgFgEIgGgHQgIgDgBgBQgFgBgCgBQgFgBABgCQAAgCgCABQgDABgBAAQgDgDAAgBIgIgEQgMgHgGAAQgGAAgIAFQgCABgDABQgDADgDACgEgOago/QAIgBAMgDQAGAAAVgGQADAAAFAFQAFAEAAAEQgCAKADACQABABAHAAQAIAAADgCQACgDAFAAIAJgEQACgHACgCQABgDAAgDQAAgCADAAIAFgFQABgBAEAAQADAAABgBQABgBAFAAQAQAAAAANQAAAGgRALQgIAHgBABQgEADAAAHQAAAEAEAJQAAAIgHADQgHACAAACIAAAJQAAAIAEAFQADAGAAAJQAAAPgJAAQgIAAgBgDQgBgJgDAAQgBgDgBgBQgBAAgCAAIgCAAIgEgDQgCgBAAgDQAAgPgDgHQgEgFgDgBQgBAAgIAAQgRAAAAAOQAAAHAIAGQAKAHACAFIAAAOQgCACgLAAQgOAAgJgJQgEgEgBgHQgCgIAAgBIgWAAQgJgBgBgFQgBgBAAgIQAAgIAGgFQAGgFAAgIQgFgbAAgIQAAgGAFgDQADABAFgBgEgOigo/QACAAADAAQABAAACAAEgJggqyQABgCAHAAQAIAAAAABQADABADAGQABAAABAGQACAFAEABQAAAAAJgBQAGgCABADQAAAGAFAAQABABACAAQABAAAAACIAAALQgEAAgHADQgIACgDAAIgNADQgGAAgBABQgEACAAAEIgIAHQgJAAgCACIgYAAQgZAAgGgEQgHgFAAgGQgHgJAAgDQAAgGACgBQAAgBAIgDIANgHQACAAACgCQANgGAHAAQAQgBAHgCQAFgDAEgDgEgQ6gvcQgIAAgLADQgIACgFAGQgHAGgEAEQgEAEgBAGQgCABgCACQgEADgEADQgEADAAASQAAAKAAABQACAFAHABQAHABAFAAQADABADAFIAEAGIADADQADACABAIQAGAFALACIARAAQAAgOAGgEQACgCAHgCQAHgCABgCQAFgKAAgeQABgOAAgHQAAgLgFgEQgOgEgCgCQgGgDgKAAgEgTsgkiIgIAAQAAABgBAAQgGAHgEAGQgDAIgGAJIAAAEIAaAAIAGgNQABgCAAgJQAAgJgBgBQAAAAgDAAQAAgBgBAAgEgUugkDQgEAEgDADQgCABgBACQgFADAAACQAAACAEAEQADAFAAAMIAMAAQAFgFACgBQABgBAFgEQAAgBAAgIQAAgHADgCIAAgHIgOgCQgEAAgCAAgEgV3gizQgBABgCABQgMAEAAAGQAAAGAFADQAFADACADQACAIAAAEQAAABAIAAQADAAADgBQABgDADAAQABAAAAgHQgCgJAIgFIALgLQAJgMAAgBQAAgFgEgEIgDgGQgEgEgDAAQAAgBgHAAQgHAAgBAGQgCAKgCACQgGAFgBABQgCACgCADgA0L+BQAOASAAADQABAFABAKQABACAIAFQAHAIAAAFIACALQAAACgFAUIADAZQAAAOAEAGQAKAUAFAOQAAADAAASQAAANAGAFQAJAFAGAGQACABACAEQADADAFAAQADAAAEgBQABAAACgEIANAAQAMAAACACQABAAADACQAEADADABQATADAKgCQASgEADAVIAAAcQAAAcgDAHQgEANgSAAQgIAAgGgCQgLgEgBgBQgFgJgDgCQgEgEgHgCQgDAKAAALQgPgIgDgCQgBAAgJgEQgDgCgEgFQgMgHAAgEQAAgNgFgFQgDgFgNgIQgOgHgCgFQgDgHgBgPQgCgNgFgHIgNgRQAAAAgEgBIgDgPQgCgGgEgDQgGgDgDgCIgQgPQgEgKgEgGQgGgNgHgCQgUgFgWAAIg/AEQgFAAgCgDQgDgCgCgBQgPgGgFgHQgDgCAAgLQgBgKgBgBQgDAAAAgDQAAgCAAgCQgBgDABgEQAAgLgFAAIAAgEQABgDgDACQgBABgBgDQgBgCAAAAQgEgHgEgCQgHgCgDgDQgDgCgJgCQgCgBgCgDQgBgCgDgBQgEgBABgDIABgCIAAgHQgFgGgDgDQgCgJgDgCIgFgGQgDgEgDgBIgHgCQgCgEgCAAIgJgHQgGgDgIgGQgFgDgOgRQgDgEgHgDQgGgCgDgCIgWgMQgKgCgDgCQgEgEgFgDQgbgRgTAAQgMAAgCACQgFABgFAKQgBAFgCAAQgDgBAAACQAAABAAAEQgEAHgFAAQgFAAgHgDQgCgBgGgHQgDgBgCgBQgCgCgBgDQgCgJgBgCQABgBACgBQABgCACgCQACAAADgBQADgCAFgCQADgCAEgCQAOgHAMACQAEAAAHgDIALgGQAJgFAAgBIAFgIQAGgHAJgJQAIgHARACQAGAAAFgFQACgDAJAAIAdgDQAYAAALAGQAHADAFAUIAEAGQACACACAGQACAJAEAHQADAFAJATQAHAJAPAMIASANQAEADACAAIASAPIAEAAIAGAEQAIAAAaAJQAKAEATALQAOAIANAAQAIAAAbAGQAIABAYAEQAFAAALAKQADADAHAIgEgYjgicQABgCAEgGQACgFADgFQABgBAGAAQAKAAADAHQACAEAAAMQAAAHgFACQgGAAgFACQgBAJgEADQgCABgIAAQgJAAgCgGQgBgEgBgCQgBgCgEABQAEgIABgCQAAgBABAAQAFgBADgBQABgBABgBgEgYmgiaQABAAACABIAAgDEgXbgiiIgCAJQAAAFABAAQADADACACQACAEAFAAQAAASACAFQAAACASAGQACAAACADIADACQABABACACQABABADAAQAIAAAEgHQAFgLADgEIACgCQgCgBgFAAIAAgGQgJgEgCAAQgOgBgCgIQgDgKgGgKQgKABgFAAIgGgCQACACABAAQABAAACAAEgXbgiiIAAgCIADAAQAAgBgBgCQgEAAACAFgA2k3xIAAACQACADACAAQADgBAAADIAAAFQAJAAAHgFQAHgGAAAAQAIAAAEAMQADAFACAIQANAWACACIAIAJQAEACALACQAUASAGAAQAIABgBgFQgBgBACAAQAEAAABAAIABgGQAEgWAAAAQAAgGgEgSQgCgTgBgEQgDgGgCgEQgBgGgCgEQgEgCAAgBQAAgFgBgBQgCgCAAgCQgEgBAAgCQAAgjgBgOIAAgSQABgCAAgBQAAgDgDAAQgCAAABgFQABgHAAAAQgBgDgCgDQgCgCAAgFQAAgHAIgTQAKgZAAgBQAAgFgGgSQgHgLgEgJQgIgNgEgDQgIgGgGgBQgCAAgIAAIgLAAIgLAFQgEAAgEgFQgFgFAAgDQgJgDgBAAQgDgCgKAAQAAAAgRABQgFAAgEgDQgEgDgFgJQgFgIgCgCIgKgGQgDgCgFgIQgIgRgEgDQgBgCgCgEQgCgEAAAAQgDgBgNAAIgOAAQgLgDgGgBIgSgDIgIgEQgCgBgBgGIgEgEQgHgHAAgMQAAgEABgCQABgBAFgFQAFgKAAgBQAAgCgCgGQgDgGgBgBQgKgBgHgGIgRgMQgHgCgDgCQgFgCgHAAQgIAAgBABQgFAAgEAGIAAANQAAACgDAAQAAADgFAAQgTAAgFgVQgGgagNAAQgEAAgDADQgEADgDAAQgCAAgHgGIgJgHQgLgGgNgDQgTgCgGgEQgEgDgGgFQgFgGgDgCQgggQgNAAQgagCgEAAQgSgDAAgKQAAgEADgHQAFgHAEAAQAEAAAGAEIAQAAQAUAAAFgDEgo0gf9QgBAJgCANQAAAQABADQACAIALAAQAHAAACgEQAEgEAFAAQAEAAAEAIQABADACAGQACADACAPQADAHAKABQALABADAGQAKATAAAPQgDAfAMAAQABAAATgJQAHAAAAARQAAAIgCAMQAAAKADASQAAABAGAMIAGALQACADgBAJIAAAeQAAAAAFAJQAFABAKgHQAIgHAGAAQAGAAAEAGQAHAEAFAAQALAAACgPQACgUAEgEQAMgQAYAAQANAAADAEQAEADAAALQAAAFgMAGQgGAEAAALQAAAHACABQABADAGAAQAEAAAJgGQAJgIACgBQAHgHACAAQACAAAKAAIAYADQALAAANgDQAMgEAMACQAIAAAMgJQAMgIAGgCQAIgDAoAAQAEAAAJAAQAIABAEgBQAHgFANAAQAMAAASALQATAKACAAQAGAAAIgHQACgCAAgBQACgBADABIAIAAQAPAAAIADQADABADABQADAAAEACQADABAIAAIANgBQACgCABgDQADgEABgCQAEgDADgDQABgBAHAAQANAAAFABQABAAACACQACACACAAIACAJQAAAEgCgBQgBgBgBADIAAAIQAAAHAEAHQAFAKAHAAQAGAAACgOQAAgFADgHQABgEAEgFQAFgIAFAAQAHAAAFAGQADACAAADQABAAAEAAQACAGABAPIAVABQAMAAACAKQABACgBAHQgDAHABADQABAFAFAAQADABALABQADABAKgBQAGAAADAEQAHAKAFAAIAWgEQAMAAAGAGQAHAFAIAAQAFAAAJgEIAGACQAIADAFAAQAGAAADAGQAFAPAAAEIgCAKQgCAGgDgBQgBAAAAADQAAADAAAAQgEgBAAACQgBABgBADIgJAHQgCAEgCAAIgNACQgFAAgCgCQgDgDgEgBQgFgBgNAAQgSAAgIAHQgLAKAAAJQAAAHAFADQACADAIACQAEADADAEQAHAHAAABIAAASIgiAAQgFgEgGgCQgHgBgEgCQgGgLgKgDQgFgCgFgJQgFgJgBgCQgEgFgNgJIgUgOQgQgHgEgDQgHgCAAgCQAAgCgDgBQgCgBABgBQgGgCgBAAQAAgDgCgBQgEgCgJAAQgMABgGAAIgbAAQgEgBgDgGQgEgIgDgEQgKgIgSADQgDAAgMgDQgMgCgCgBQgCgDgCAAIgFgCQgEgCgGgGQgMgQgEgCQgTgOgEgBQgCgBgYAAIgQAAQgFAAgFACQgDACgBAAQgEAAgIgEQgIgDgBAAQgFgEgKAAQgFAAgNAHIgUAHQgCAFgDABQgFAAgCADQgFAFgGAMQgHAJgGAHQgFAEgBABQgDABgJAAIgpABQgNAAgIgFQgLgJgDgEQgHACgIASQgCAEgBAHQgDANgBAFIgQAfQgLAOgCAIQgDALgOAJQgJAFgNAGQgcAMAAAeQAAAIABADQABAFAHAFQAHAGABACQACAAAIACQAEABAKgBQAJABACAKQAEALAEALQAFAMAMAEQANAFACAFQACADAHAIQAHAIADADQACAJAMACQALACAMAJQAFAEAKAOQACACACAAQADADAKAKQAEAEAKAQQACADAKAMQAGALAFAHQAJAKADAMQACAIAAAQIAAAYQgDADgIABQgDACgBABIAAAAIAAABQAAABgEABQgBABgBAAIAAABQAAABAAABQgCAAAAAAQAAABAAADQgBACgBAEQgDAOAAAIQgCAQAAAhQAAARAFAKQACAHANAVQAEAHgBAYQgCAVAJAIQACADABABQABACAGABQAKADAFABQALAEABAAQAJAEADADQAFAIAFAPQAGANAQAAQALAAADgHIACgQQAAgOgCgEQgDgFAAgKQAAgMAAgBQACgEAHgNQAFgIAAgVQACgBACgLQABgKAFgDQAHgFATAAQAwAAAAAYQAAANgEAEIgFAEIAAAIQAAAKACAEQASAAAGADIAEAEIAAACQABABACAAIAFAKIALAQQADAEAHASQAGATABABQAEAFALAHQADADACAJQAAAFACALIAAA3IgEACIAAADQAAACgCAEIgBALQAAAMAFADQALAFAFAHQAGAGAAAPQgCAEACAGQACAHAFAAQABAAAGgHIAGgDQgBgDABgCQAEgDgBgGIAAgLQAAgFAEgDQABgCAEgFQAGgFAAgNQAAgMgEgKQgCgFgBgCQgDgDAAgHQAAgDAEgNQAAgHACgDQADgCABgCQACgMAKgSQADgGAOgUQAAgBAKgEQALgEAHAAQADAAALACQALACADACQAPAGAHAKQAHAIAKAQQAJAMAJAHQACACAHAAQAGACADAGQAAACAAAFQACAEACAAQAIgCgFAKQABAKACASQAHAEAGgBQADAAAEgBQAOAAALAHQAAAHADAJQAEAPACAFQAEAHAHAAQAKAAAHgMQAGgKAAgNQAAgIgDgEIgIgHQgEgBgBgCQgDgDABgKQAAgIgEgDQgGgFgHgBQgFAAgBgBQAAgBgCgDQgGgHgEgDQgDgIAAgDQAAgEACgCQAFgEADgFQAEgEABgCQABgDAAgFQAAgGgDgFQgDgGAAgCQANgTAAgNQAAgJAAgBQgHgKgCgDQgEgGgFgSQgEgFgBgDQgEgJAAgFQgCgBgBgDQgBgFAAgOQAAgQgEgGQgDgIgCgDQgBgEgGgDQgTgJgEgFQgGgFAAgQQgCgDAAgEIgCgQQAAgQgDgNQgCgHgSghQgGgIgOgkIgKgYQgCgEgCgKQgBgJgCgCIAAgJIARAAIALAEQAEABAIAEIAfAAQACAAAJAHQADACADAAQADABAAAHIAAAOIAEACIAAADQACAAAFACQADAAAIgDQAFAAAJAHQAEACADABQABABAAAIQAAAEgEAHQgEAHAAAFQAAAJAIAEQAFADAJAEQAKAFAGgCQAIgCAJAJIAJAAIACgVQgCgHAAgEQAAgIAGgCQALgFAdAFQANAAABgDQAAgCAGgCQABgBAEgDQACAAAKgDQALgCAFAEIAHAAIAAgWQgFgHgCgCQgDgFgHAAQgKgCgBgGQgBgCAAgGQAFgOACgHIAEgUQAAgMgOgGQgKgFgNAAQgNAAgFADQgFADgBACQgBABAAAEQAAAFAKAJQAKAKAAAGQAAAFgEAEQgEAEgEAAQgDAAgEgDQgDgDgCgCQgIgFgBgDQgCgIgDgFQgEgJgGAAQgSgCgHgTQgFgPAAgPQAAgPgEgSQgCgIgIgGQgGgFgGgBQgXgIgGgIQgHgIAAgQQAAgNAIABQAOACAFgDQAGgDAKgBQANgBAEAAQAKgCAEgCIAJgJQAHgGAIgDQAEAAALAAIAeADQANAAAHgQQABgDAAgCQACgEACAAIAcgCQAEAAAFgDIAXgEQACAFABANQACALAHAEQADABAPALQAEACABAEQAAACAEAFQABAEAKAMQAAABADAHQAAAEAEABQAFACAAABQABAAAAAFQAAACABADQAAACACAEAww/JIADgQQAAgKgIgCQgIgEgBgLQgBgIgBgBQgBgDgGgBIgTAAQgDgGAAgKQAAgGgDgKQgEgLgDgDQgHgHgKAEQAAgJgCgEIgIAAQgCAAgDADQgBABAAACQgEAFAAABQAAACADAFQACAGAAAFQAAAFgCAGQgDAFAAAHQAAARAMADQATAFACAIQABAEAAAJQABAIADADQABAAAFAHQAFAFAEAAQAOAAgEgMIAHAAQAJAFABADgEgJDgn3QgCABAAAEQAAADADADQACACAEADIAFAGIACAIQABACAEACQADACACACQABACAEAIIAJAAIAAgoQAAgCgDAAQgDgBAAgBQAAgCAAgBQgBgBgCAAIgCgCQADgDgGgCQgHgCgDAAQgEAAgDAEQgBAAAAABQgEACgBABgEgJagjUQgBAGgCAFQgDAKgEAFQgHAHAAAFIgCAMIACAKIAYAAQADABADAIQAEAIAEABQABAAAKAAQAIAAAFAEQAFAGAMAAQAKAAACgCQABgBAIgMQAEAAAAgCIAAgEIADgFQAFgGAAgDQACgFAEgFQAFgGAGgCQARgIAJAAQAGAAAIAIQAIAHAAAHQAAAFgjAcQgLAGgIAGQgOAKAAAJQAAAEANALQAAAEAAAFQABADAIAAQADAAAFgCQAFgDAEAAQAHAAAHAFQAIAHACAAIAZAGQAEAAAKgEIAOAAQAKAAAQACQAEAAACgEQADgDAAgEQAAgFgFgJIgIgNQgDgGgCgCIgGgDQgGgDgCgCQgBgBAAgFQAAgGADAAQACAAAAgFIAOgCQAIAAAAAEQAAADACAAQABABADgBQABACABAFQAAAEACADQABABAKAcIARAAQAEAAAAgGIAAgLQAAgMgBgDQgEgFgFgJQgDgBgBgEQgBgEgDAAQADgJgFADQgCgDgCAAQgFgGgDgCQgHgDAAgEQgBgMgCgEQAAgBgDgCQgCgBAAAAIAAgHQgDABABgEQAAgEgBAAQgEgBAAgDQgKgCgFAAQgHgBgBgBQgCgCAAgDIAAgPQACgGAAgFQAAgIgKgDQgLgDgBgCQgFgEADgKIgXABQgLAAABgMIgPAAQgFAEgFAHIgFAFIgBAHQgCADgDAOQgDAHgGAAQgMgDgEAAQgGAAgBABIgFABQgDAAADADQADADgMAAQgBAEgDACQgCADgCABIgNAAQgKAAgIgEQgGgEgGAAQgGAAgEAHIAAABIgCAAQAAABAAACgEgJYgjXQgBABgBACEgPCglVQAAADAAADQAAADgCAAQgCAAAAABQgBAAAAAAIAAABQgBAAAAABQAAAEAAABQgCALgBAFIAAAQIAJAAIAHgHQAAgCADgCQACAAABgDQAAgEAFAAQABAAACgCQAEgFAAgEQAAgGgJgDQgKgEgDgHIgDAAIAAAAQgBAFgDAFArV93QAAARgCAHIAAAUIAMAAQAKgEADgKQABgGAAgOQAAgPgCgEQgEAAgFgCQgEgDgBAAQgDAAgDACQgCACAAAAQAAAGAAAEgArY93IADAAAnq9fQgEAAgEgEQgEgEgCAAIgVgBQgJgZgPAAQgYAAgKADQgGACgGAFQgBAAAAABQgBABAAABQgIABgDAEQgBACgBADQgCAGAAANQAAARAEACIAQAAQAFAAAOAfIAAALQAAADAFADQADAIAAAJQAAAGgDALQgBABgDAFQgBAFAAADQgKAEgHAAQgEAFAAAKQAAAKAJAFQAKAGADAGQACAFAFAKQAFAIAGAAQADAAAPgVQAIAAAGgFQAFgGAAgIQgFgOAAgEQAAgIAIgIQAHgHAGAAIAAgHQgHgHgBgBQgBgCAAgFQAAgGABgBQAAgCAFgFQACgFABgBIAAgHIgDgNQgDgDAAgIQAAgLAFgGQADgFAJgJgEgwFg4PQAAADAAALQgCAJgDAGQgFADgCABQgCACgBAFIAAARQAAASAFALQAAABAIATQAAANgLADQgOABgIAEQgIAEgCAHQgEAGgBAOQAAAIABAOQAAANgGAHQgLAKgDADQgDAFAAALQAAALARAdQADAEAHAKIABADQABACABAFIAAAJQAAANgFADQgHAGgEAKQgJAVACASIAABDQAAAGgEAJQAAAJAHAAQAFAAACgCQADgCACgCQACgCAFgDQAGgEABAAQAJAAAAANQAAAFgHAIQgIAIAAADQgGAKADAUQAAAJgDAGQgCADgDAIQgCAFgDALQgDAIgGABQgJgcAAgLQAAgFAEAAIAAgDIgNAAIgIAJQgCADgCAKIgEAEQgDADAAACIACBKQgDAsARAAQAEAAABgCQAEgFAAAAQAEgEAFAAQAFAAAEADQABAAAAABQACADABAGQAAABgDADQABAFABAGIgLACIAAAQQAFAJAAASQAAAIgCAIQgDAIAAAIIgDAAQgHAAgDgIQgFgJgDgFQgBgEgEgDQgFgEgCgCQgHgCgDgDIgSAAQgBADAAAIQAAAFABACQAAACAFAFIAXAkQAGAIALARQAJAPALAGIAFAFQADAAACADIAUAOQAIAGAAgCQABgBAEACQAKAFAKANQAHAJAGATQACAFAFAHQAHAIAIACQAVADAJAEQAMAEANALQAHAHAMALQAQAMACATIADAbQADALAQAEQADAAAIAHQADADAAAIQAAAEgDAMIAAAUQAAALgCAEQgBADgGACIAAAIQAAAOAMAIQAJAGAKAAQAPAAAGAEQAOAGAAAKQAAAEgBABQgCACgDAEIAAAlIAYAAQAHAAAGAEQAHAEAFAAQAAAFgDAEQgCAFAAAFQAAAIACABQAFACAFAJQAKAQABANQAEASABAEIAHAUQACAKATAAQAJABAPgCQAMgBAHAFQAEAEAJAOQAAABADAAQACACABAEQACAGACABQACACAAACQAAADABABQADACABAGQAHALAEAKQACADADANQADAGAHAKQAFAKAHAFQACABAJAOQAJAMAFAAQAFAAADgDQADgEACgCQAEgEAHgEQAHgEACgBQADgDAAgKQgBgLAAgFQAEAAAMAHQAEACAKAJQAFAFAogBIAXAAQACAAAGgEQABgBAGAAQAIAAACAAQADACADAFQAGANAAADQAAAFgIALQgDAGgIAJQgOAUgDAAQgFAAgNgJQgFgDgBgGQgCgCgHAAQgJAAgGAFQgGAEgFAAIgKgBQgDgGgEAAQgMgEgHAAQgPAAgDAIQgBACAAAVIAAAIIAAAFQAAABAAABEgxCgt6QAAAEABAKEgvugnLIAVAAQAHAAAQgEQAGgBAFgGQADgFAEgCQAFgEAFAAQADgBAFgCQAEAAAOAHQAHACAEAAQABABAAAIQAAAGgBABQgCADgFABQgBAAgGACQgFACAAABQgKAJgBACQgCADAAAJQAAAOAAACQACAHAIAHQADACAMAHQAEACAAAIQAAAGgDABQgCABAAAGQAAADgBAEQAAAEACAAQADgBAAABQgCACAFABQADAAAAAHQgBAEAAAHQAAADgDAHQAAAGADADQABAAABACQABACACABQACAAAAADQAAACADACQACABAKABQABAAACAAQADABAAAEQAAACAEAAQADAAABAAIAGAEQADABAFACQACABAEADQAGAFAAAIQAAAEgFAKQgEALgDAAQgFAAgBgEQgCgCAAgBQgFgCgBgCQgDgEgBgBIgHgGQgJgGgEgFQgJgDAAgCQgBgDgCgDQgDgCgFgBQgFgBgCgBQgNgFgCgCQgHgIAAgIQACgKAAgHQAAgJgMgKQgJgIgHgCQgQABgDgHIAAgTQgCgKgFgHQgGgHgJgFQgLgGgDgHQgEgFAAgNQAAgJACgCQAAgDACAAQACgBACAAQACAAACACgEgsvgi0QgBAAAAABQgBACgCACQgBADAAAGQAAANAEAIQACAGAMAEIANAAQABgEAAgOIAAgOIgGgFQgNgJgDAAQgEAAgBABgEgv2gnMIAIABEgp5gfBIAEgDIAAgBQAAgBABgBIAAAAIAAAAIAAgCIAEgIQABgFAAgBQACgBAHgDQAHgEAEAAQAFAAAFADQACAAAAADIADAAQAHAEAAAJQAAAGgEAFQgEAEAAAKIAAAYQADAcgVAFQgEgHgCgDQgDgFgEAAQgIAAgDAEIgDAAIAAAEIgCADQgEACAAACIAAAFQAAAHABAEIAAAJQgDACgIAAQgJAAgBgFQgEgIAAgEQAAgFALgPQAKgOgBgHIAAgeQgBgGAGgCQABgCACAAgEgpjgdRQAAAAACABQAKACADAgQADASgBATQALgEAMAGQALAGAAAMQAAALgEADQgCACgKAAQgFAAgKgDQgKgDgDgBQgLgIgBgCQgCgBAAgKQAAgHAFgFQAEgEAAgJQAAgGgDgEQgGgIAAAAQgGgKAAgKQAAgGABgDQAAgCACgBQAAAAABgBQACgDACgBQABAAAEAAgEgptgdMQAFgFAFAAEgp/ge/QAFgBABgBEgqVgdEQABAFAEAFQAHAGACAEQAGALACARQADATAAAsQAAAAANADQAIABAGAFQAGAFABAJQAAAMACADQAEAIAPAIQAEADAEAIQAEALACAAIAAAWIgQACQgNAAgJgIQgJgIgKAAQgBAAgGADQgDAAgCAEQgEADgMAAIgTgBQACgFgEgGQgFgFgBgCQgCgFAAgFQAAgGgBgCQgHgNAAgCQgFgKAAgHQgJADgDASQgCAKgBAPIgUAAQgHgIgCgFQgCgFAAgOQAAgUAHgFQAIgFABgCQAAgFAAgHQgBgbAAgHQgBgIAPAAQAPAAAJAHIAHAHQAEAFADgBQACgJAAgYQADgJAAgFQAAgEADgEQABgDAAgCQAAgDgCgGQgFgIgCAAQAAgDgBAAIAAAAQABgBACgBgEgqfgdEQAHgCADAAIAAACEgo0ggEQAAADAAAEQgCAEgDABEgoWgd/QAAAAAAABQgCAHAAAGQAAAIACACQABACAAAGQAGAAAJADQAKAAAAgWQAAgLgDgEQgGgFgFgFIgHAAgEgohgdCQgIAAgDACQAAABgCACQgEAGAAAKQAAAIACACQABACAIAAQALAAAAgMQAAgHgDgFQgCgGAAgDgEgcwggVQgIACgGAAIAAgBQACAAABgBgEgptgYLQgCAAAAACQgBACAAAFIADALQAAAGAFAFQAAAAAFADQADABABABQABADACADQABAAADACQAHAFAIAOIAFALIAFAFQABABAAAEQAAACgCAIQAAAEACAEQAAABAGAEQAEAEACADQAGgBAHgEQAIgIAFgDQAHgFADgEQAFgJAIAAQAHAAACAEIAHAFQAAABADACIADAEQABABADgBIAAAEIAHAAQAMAAAAgLQAAgHgDgDQgDgDgEgDQgEgEgHAAQgDgDgBAAIgFgEQAAgDgCgBIgJgHIgEAAIAAgEQgFgGgDgDQgEgEgEgBQgUgBgEgBQgKgGgIgKQgSghgMAAQgJAAgGAGQgFAEAAAIgEgjggTbQAAAAAAABIAAABQgCACAAABIAAABEgjagTfQgEAAgCADAlb2RQAAAOgHAHIAAAVQAEAAAEABQAEAAAJgQQAGgPAAgEQAAgEgBgBQgDgCgCgDIgFgGQgCgDgDAAQgEAAAAAAQgBABAAACQABAEAAAEgAma12QgCAEAAAEQAAAIAKAAQAHAAADgDIAFgIIAAgQIgPAAQgCABAAADQgDABAAADQgBAAAAABIgCAAIAAACQABgBABgBAlc2ZQgBABgBADQABABACACQAAABAAAAAmv22QAIAAAHAAQAEABAAALQAAAGgFAHQgGAJgEAFQAAADgBAAIgEAAIgFACQgKABgFABQgKACgHARQgFAPgOAAQgJgDgEAAQgFAAgIAGQgJAHgHAAQgLAAgDgEQAAgHgEAAQgEgCAAgDQAAgFABAAQAAgBAEgEQABgBABAAQAAAAABgBQACAAADgBQABgBAAgBQABgCABgCQADgHAAgIQgBgDACgCQAEgBAAgDQAAgEAEAAQACAAAFABIAdADQAOAAACgFQAFgLAEgEQABgCAGgCIAIgFQADgCAOAAgAkQ0QQgDADAAABQAAACgCADIAAAAQAAAGAJAMQAGAHAJAAQAIAAACgBQABgCAAgGIgDgJQgGgHgBgCQgCgEgBgBQgBgBgDAAIgKgBQgCAAgBAAQgDAAAAABQgBAAABADIgCABQAAABAAADAlL0fQgDgCgDAAQgNgDgFAAQAAAPgEALQgDALAAADQAAAHACAFQACACADAEIALAAQAAgJACgFQABgJAJABQAFAAAFgEQAEgCADgBQABgBAAgHQAAgFgKgIQgEgCgDgBgAj3y/IAAAGQADACAFADQAFADACAHQAAADADAFQAEAHAEADIAIAAQACgPABgHQABgJACgDQAEgFAAgCQAAgGgIgBQgKgBgCgCIgWAAIAAACIgCAAgAj1zJIgCAKAwg43QAEgEACgFQABgEAFgFQAFgGADAAQAEAAAAABQABACADAFQACAEAEADQAIAMABAFQACALAHAFQACABAHAAIALABQADAAAFADQADACAFAEQAEABACAGQABADACAGQADAHABARQADAOAAADQAAAEgDATIAAALQgBADgDAHIgHAAQgBgXgRgNQgHgFgCgBQgEgCgHABQgEAAgHgEQgGgDgBgCQgCgDAAgIQgBgJgBgEQgCgJgLgHQgNgGgFgEQgHgHAAgLQAAgIAAgCQAAAAABgBQACgCADgCQACgBAAAAgAuN2kIAHAEIAHAJIAEAIIAHAAQAHABAEAGIAEgDQAAgBABgDQAEAAAGgCQAGAAAIAHQAHAHAAAGQAAAGgFAEQgIAHgDAFQgDADgGADQgIAFgCABIgOAAQgCgYgHgBQgSgFgEgDQgCgBgEgIQgEgJgEgBQgCAAgDAAQgCAAABgCQgEgCAAgCQgHgGAAgDIAEAAQAFgHAVAAQAGAAADABgAvh1LIAEAUQAAAIgIAHQgHAHAAAIQAAAJAHABIAlAAQAAgCACgDQADgEAAgEQAAgFgFgHQgGgHAAgBQAAgEAGgFQAHgFAAgKIgEgXQgDAAgGgBQgBAAgBAAQgEABgEACQgCABgDABQgMAHAAAJgAr81HQgIgFgGAAQgOAHgEAAQgCgBgCgBQgFgCgCAAIgIAAIgCAMQAAABACAJQACAJAAAEQgBAHAGALIAIAAQACgIAAgBQACgEAEgBQAFgCAMgCQAUgJAAgKQAAgIgJgGgAtg00QgEAFgCABQgBABAAABAtg00QgDABgBACQgDACAAADIAAAAQgCACAAADQAAAGAFALIAAASIASAAQAIgFAAgCQACgBAAgIQAAgKgHgKQgGgMgJAAQgCAAAAAAgAtryRQABgCgDAAIgHACAtryRIgJAAIgCAAQgFAHAAAGQAAADADANQAAADgDAKQAAADAEAFQAFAGACACQAAACAAADQAAACADABQABAAACACQABABACAAQACAAAHgHIAAgDQABgBAEgCQAEgDAFgCIAGAAIAAgGQACgIAAgNQgCgEACgBQAAgBADgCIAAgLQAAgOgHAAQgBAAgFACQgGACgBACQgHAFgIAAQgDAAAAgCgArIywQgBgDgFgFQgJgHgFAAQgFAAgCAFQgDACAAAEQgFADgHAFQgJAFgFAPQgFAPgPgDQgCAAgEACQgFABAAABQgDABAAAFQAAACAAACQAAAHAAABQACACAIAEQAGAEAAAMQAAACADAHQAFAIAAADQAAADAFAQQAAgBAIgFQADgFAFABIATAAQAGAAAEgHQADgKADgGIAAgKQAAgGACgCIAIgLQACgDAEgKQAEgEAAgEIAAgJIgCgQgApwwFQACgBAOAAQAAgCADgDQACgEgBgGQgBgIADgHQASADAJgMQABgCABgCIADgBIAGgGIAHgEQAEgDABAAQADAAAOAJQAHACATACIAAAOIgVAAQgGAAgDgBQgIgBgBACQgUAQgFAKQgCABgEAHQgCADgDABQgHACgEAFQgDAAgCAFQgFAAgCACQgCABgBACQgCACAAACIgMAFQgEACgEAAQgMAAAAgOQAAgHAHgFQAFgBAAgFQAAgCAAgBgAp4wCQADgCAFgBAr6wcQgFAAAAADIAAAAAr6wcQgDACgCABQgFADgBADIgBABQgBACAAANQAAATAKAAQALAAADgPQADgRACgFQgOgHgCAAgAtIvmQgCAEAAADQAAAIAHAKQAFAGAEAEQAGADADAHQAAAGACACIAIAAQAHAAACgBQACgBADgHQAEgNAAgDQAAgHgBgBQgCgDgHgBQgEAAgEgBQgDAAgCgGIAAgLIgFgDQgDgEgCAAQgCAAgEgDQgBAAgCACQgDABgEAGQgCACAAABgAusxBQACAGABACQAFAFABACIAHAAIACgRQAAgIADABQACAAAAgHQAAgIgDgDIgIgFIgHAAQAAACgBADQAAADgCACIgDAQQAAADABADgAt/vPQgGAAgFADIgGAAQAAACgEAFQgDAFAAAFQAAAMASAAQAIAAADAAQAEgCAEgFIAHgPQAAgCgBgBQgEgBgCgBQAAgCgBgBQgCgCgDAAQgDAAgEAAgAvjuuQgCABgBADAvjuuQgCAAgCAAIABAEQgCABAAAFQAAAEAFAHQABADAGAIIAWAAIAAggQgHgHgFAAQgFAAgEAEQgCACgDAAQgCAAgBABgAs/vwQgGAEgDAGAtCtXQgEADgEAEQgCAFgDgCIAAAHQAAAHADACQACACAJAAQAEAAAIgCIAAgaIgFAAIgHAAQgBAAAAAAgAs6tXIgIAAAtDrpIAAARIAMABQAKAAABgDQAIgNACgCIAAgLIgNgCQgFAAgGAEQgDABgCACQgBAAgBABQgBAAgBABgAsVtXQgCADgBADQgBAEAAAEQAdAGAAARQAAAGgGAFQgFAEgHAAQgMAAgDgEIgQAAIgCAHQAAAEAGAFQAEADAGAFQAFAFAGADQADAAALAAQAKAAAHgDQAHgFABgEQAAgIADgGQAEgJAAgDQAAgFgCgCQgDgDgBgEQgBgDAAgFQAAgGAAgCIgEgFQgEgFgCgCQgJgDgHAAIgHABgAtHrtIAAAEIAEAAAqHs5IAAAFAqHs5IgBADQAAABABABIgBAQQAAAGADADQABACAJAIIAhAAIAAgLQgDgHgHgHQgHgHgDgDQgFgDgGAAIgJgEQgCACgDAAgAsOtZIgHACIAAAAAmzuYQgDABgCABQAAAEgCAGQAAAAAFANIAEAMQADAIADACQADAEAHAAQAHAAADgFQAFgJAAAAQgBgMADgCQABgBAHAAQADAAAMAGQAEAAAFgDIAAgNQAAgKgCgDQgCgCgEgCQgEgCgBAAQgIgQgGAAQgCAAgDAFQgEAFAAADQgDAIgBACQgCAAgHAAQgLgDgFAAQAAABABACQAAAFgDgDgAmwuYQgCAAgBAAAkRtQQgHAAAAAAIAAABQAAACgCACQgBAAAAADQgBADAAAGQAAAJABAHQABADAFAFIAIAHQAFAGACAAQAJAAAAgYQAAgegUAAgAwi42IABgBQABAAAAAAAy82bIACgBQAKgIAIAAQANAAACAEIADAGQAAABADAFQAAAFgFADQgHAFgBADIgLAOQgHANgEAFIgIAGQgDADgCAGIgHAAQgDgGAAgFQAAgGAEgDQAEgDAAgFQAAgFgFgHQgGgHAAgEQAAgEAFgCQAGgCAAgBQABgDABgCQACgBACgCQABAAAAAAIAAgBgAw62RQgCADgBADQgDAFAAADQAAADAJAHQAFADAKAAQAKAAAEgDQAIgIAAgCQAAgGgIgDQgIgFgBAAgAzD2WQAAgCACgBQABAAABAAAyk1FQgHAKAAAKQAAAGADAGQADAGAAAEQAAAIgFAHQAAAAgCABQgDAAAAAEIAAASQAAACAHAAQAEAAADgEQADgDABgCQAJgLABgCQACgLAFgDQAHgJADABIAAgHQgIgSgEgGQgDgDgKgDgAySy5QgCACgBABQgBACAAAJIADAPQABAGAGADQAAABADADQACADAEAAIANADQAFAAADgEQADgDAAgHIABgRQAAgLgBgBQgFgBgIgCQgGgFgEAAIgGgCIgEgBIAAADIAAADgAyMy8QgFABgBACAyIy+QgCACgCAAAy+2ZQABgBABgBA2q4CQAAABAAACIACADQAAAAABABQAAABABABIABACQAAABABACQAAABAAACA2l33IABAGA4M5HQAMAAACACQADACADAJQACADACADQAEADAAADIABAOQAAAIgGAEQgIAFgBACQgGAIgFACQgDABgLAAQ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JgDAGAAQAGAAAJgFQAKgEAGAAQAYAAAKgBIAPgKQACgCAOAAQAKAAAUAFQATAFAKAAIA4AAQAAAMAGAIQACACAMAKQACADADAAIARAAQAHAAAQAAIA1AAQAEAAAHAHQAIAGADABIAiABQABAAACgCQACgBADAAQACAAAPgHQAFgDAPgCQAPgFAIAAQAMAAACACQABAAAIALQAEAGAHAFQADABAAAFIAAAIQAAAMgDAFQgGAGAAABQgBABAAAEQAAAFAFAKQAFAIADACQAFADAUAAIARAAQAEAAAGgFQATgIADgFQACgGABAAQAHAAAAgBQgCgDADAAQACAAACAAQAHAAAAgBQgBgDACAAQADAAACABIAHAAIANgCIAdAAQAKAAAGgFQADgGACgGIAOgVQAGgFAEgEQAIgHgCgGgA5ao8QACADACABQADADAFAAQAKABADAHQABACAAAMQAAANgCADQgDACgIAAQgMAAgCgHQAAgLgBgGQgCgOgJgJIAAgLIAFAAIACAAQAAABAAACQAAADAAACQAAACAGABgA5ipHQACACAAABQACAFAEADA09g6QAAADAEACQACABAEACIADADIAAAHQAEALARAAIAKgBIAAgIIgPgUQgHgFgFgCQgDgBgCgBIgIAAQgEAEAAAFgAnSlZQgCADgEAEQgCABgEACQgEAAgCAAIAAAKQACACAFAIQAGAGAEAAQARAAAAgVQAAgFgFgDQgFgEgFAAQgEACgDACAnHkbQAFgEACgFQADgFAAgBEglLAOTQAIgCAJgCQABgBAFgDQACgDAIAAQAFgCADgGQADgGABgEQAEgHAJgHQAEgDAMgFQAOgFAFgFQACAAANAAQAKAAAZAFQAaAFAKAAQAMAAADAAQAEgCABgEQAGAAAAgCQgBgFAJgBIAFgBQAEgDAJAAQAJAAARAHQADABAHACQAGADAFAAQAGAAAJgDQAJgDAGAAQAJAAANAKQAPAMAKADQAUAFAFACIAbAJQADAAAMAAIAHAEQAEAAACABQAKAEAcALQAKAFAWAMQANAIAMACQAMACAOAEQAFAAAGAFQAKACADACQAIADAIAGIASAJQALACARAIQADACAFAGQAJAGABAAQAOADABAJQAAAQADAKQACAJAAANQAAAQgBADQgBAIgHAEQgEACgKAEQgIADAAAMQAAAIAJAHQAGADAOAKQACABACACQABAAAAAEQAAACAKACQAKAFAKAHQAIAJAOAUQAPAQARAAQAHAAAAgBQAEgIAEgFQADgHANAAQAMAAANAGQAHAEAGAFQAHABAMAHQAMAFAJABIA5AEQAKAAANAFQAHADALAFQABAAAFADQAFACAGACQAYAEACABQAGAFAMAYQAEAJAGAFQAEAEAIgBIAwABQAPAAAZgFQAHAAANAEQABAAACAAQADgBAEgDIACAAQADAFAJABQAEACAHAAQADAAAqgEQAGAAALgDQALgDAHAAQAJAAAEACIAbAQQADADADADQAEADAIACIANACQAHAAAPAGQAWADAQANQATAPAGAXIAPAuQAAACAGAJQAFAIACABIAOANQAIAQAAAbQAAAEAFAFQADAEAEACQAEABATAAIALAAQAFAAAKgDQAKgDAUgBQAsgMAIgEQARgEAIgFIAVgIQAQAAAhACQAGAAAvgKQATgEAHAAIAYAAQAYAAAGABQALAEAKANQAHAKALACQAEABAUACQAEAAAYAAQAPAAALABQASACAlAEQAFABAIgBQAFAAAEAFQADABAGAGQACADAFABQAHADAEACQAJAHANABQAHABAUAAQAZABAhAHQAtAEAWAKIAUAJQAJAHALAFQAEABAOAGQAMAFAHAFQADADADAGQABADABAEQAHAPAFADQAZAIAUACQADAAARAFQAQAEALAAQABAAAyACQAGAAAQAAQAPAAAGAEQABAAAIAEQAFACACADIAHALQABADADADQADAEADACQAKAIACABQAEADAHAAQAHAAANgEQAMgEAIAAQANAAALAEQAGABAPAGQADACAwADQAMAAAsAIQAYABAXALQAXAMAlATQAIADAOAGQANAHAJAGQAGAEATAOIATANQALAIAMAAQAHAAAOADQACAAAcgGQAWAAAHgEQABAAATgGQAEgDAMgIQAJgDACgBIAKgHQAAgCAIAAQAEAAACgDQAFgDAWgJQASgLAKgGQATgOALgFIAdgNQAXgMADAAIANgHIABgEIAGAAIAEgEQAJgLASgHQACgCAFgEIAGgBQADgCAEgJQACgFALgLQAMgMACgDQACgHAQgQQAEgFASAAQALAAAMAEQAMAEAIAAQAFAAABgBQACgBAGgEIAIgFQAKgHABgRQgIgmAiAAIALAAQADAAADAIQAFAGADAPQAAACAEAFIAGAIQADACALADQARACABACIAIAHQABABAAAIQgBALAHAGQAHAJAMAAQAGAAAIgHQAIgIAFAAQAKAAAHAKQAIAJAHAAQAIAAACgBQAEgCAGgHQAHgJAKAAQAHAAADABQACACAIAGQAFAEACACQACAEAHAAQACAAAIgJQAGgJACgDQACgQABgHQAQADAAgUIgBgdQAMAAAMgEIALgFQAEgEADgBIAAgTIgoAAQgGACgHADQgHAEgFABQgLABgNAGQgDACgyAJQgIABgSAAQgRgCgKACQgXAEgcAAQgGAAgCgBQgDgCgDgCQgFgBgBgCQgDgBAAgEQAAgJAdAAQASgBAPgEQAGgCALAAIATAAIAogFQANgEAYgIQAUgIAOgCQAegDAIgEQAPgFADgBQAIgFALAAQAJAAAPADQAIACATAEQAAAAACABQADABAAABQgDAEAIgCIADACIAFAEQABAAAIABQAHAFAOAMQAQANANAFQAFABAMAIQAIAGAKgBQANAAAaAEQAJAAABgBQABgCADgLIAGgIQAAgFAFgCQAHgGALgBIAUAAQAEAAAKgCQAIAAAFAEIAFAFQACAAACAEQAAAAAAAGQAAAFADABQADACAAACQAAAAAAABQAAAEAAADIAHAMIAOASQAQALADAEQAEAGAVAKQAJAGASAGQASAIAHAEQAGADAWALQAEACAIALQADADAMAGQAQAKAGAGIAJALQAEAEADABQAYAbAUAEQAHADAsAAIAZAAQAJAAAKgGIAIgFQABgBACgEQACgEADgCQADgEAKgLQAYgZALgDQAFgCAkAAIAfAAQAEAAAJAFQADAAANAGQAWAIAbACIBvAEQAWAAASgDQAFAAAJgBQAIgFAHgEQABgBAGAAIAEgEQABgCAHgCQAGgBAAgCQAAgDACAAQADAAABgBIAHAAIATgGIAOgIQACAAAFgEQAGgCADgEQADgEAeggIALgNQAFgGAIgBQAIgJAPgGQBCgwASguQAAgCACgCQADgBABgBQAAgBABgEQABgBAFgDQABgCAAgDQABgCAEgDQAEgDABgBIASgcQAAgMABgCQADgEAIgKQgCAFgDALEgtHAa+QABgDABgCQABgBAAAAQADgHABgDQABgFAAgJQAAgQgIgNQgEgHgQgRQgagbAFgqQABgSgGgPIgHgQQgLgLgGgQQgQgogEgJQgFgNAAgUQAAgPADgKQALgdACgGQAFgUAHgKIAMgWQADgNACgIQADgMgBgNQgCgKAEgUQAEgWAHgKQAFgIAcgcQAHgJALgEQAKgLAGgDIAIgHQAFgDABgDQAJgFAPgKIALgHQgBgCADgCQAAgBACAAQACAAABAAQAKgIADgCQACgCAEAAQABAAABgCQABgCACgBQAQgLAigRQAbgOAQgNQAYgVAQgGQALgFAMgFQAGgDAQgHQAEgBATgKQASgIAFgBIAQgFQABgDAGgCQAEAAAHAAIALgGQAIgEAKgFIASgKQATgFAZAAIAUAAQABAAALAFQAHgCAIgCQgBAEgCACQgBAAgDAAQgFgCgDAAQgHAAgFAAQgGAAgCgBEgtMAbIQgBADAAABQgBAEgBADQgFAKAAAEIgCARQgCAGAAALQAAACgEAGQgEAFgBAFIgGAQIgOAUQgDAGgBABQgDACAAADIgGAIQgCABgBAFQAAAIAAACIgKAPIgVAaIgNAOQgBAAgFAMQgFADAAAAIgEAGQgHAEACABIgOAIQgJACgXATQgMAKgTARQgRANgTAGQgOAFgGAEQgHAFgNAFIgNAHQgNAIgCAAQgRAFgWAJQgOAFgSAAQgRAAgUgGQgZgJgWgEQgmAAgHgFQgdgRgGgHIgIAAIgEAAEgtHAa+QgBACgBADQgCAEgBABQAAgBABgBQACgFACgDgAYiXNQgEgEgHAAQgBAAgBAAAYHXEIAIAAQAAAAAGAFEAfnAiJQAAgBgCAAQACAAACAAQgBAAgBABgEAfkAiNIAAgBQABgBACgCQgCACgBACgEAo5A4QQABgIgDgEQgDgFgCgHQgFgJgBgPQgBgIAAgSQABgSgCgIQgDgUgNgjQgQgpgEgOQgKgfgTgTQgZgUgPgNQgoglgRgJIghgQQgLgFgMgNQgHgHgJgMQgLgNgGgGQgdglgLgMQgIgJgGgRQgHgTgGgIIgfgsQgOgXgDgfIgSg8QgYgigFgKQgDgGgMgOQgEgDgDgEQgCgDgBgCQAAgFAAgDQAAgDgDgCQgDgFAAgBIgCgOQAAgDgHgKQgKgPgEgFQgGgHgHgRQgDgJgDgEQgDgJgGgFQgEgDgBgFQgCgGgCgCQgIgIgBgDIgLgPQgDgEgBgBQAAgDgDgDQgNgNAAgMQAFgeAAgEIAAgLQADgLABgHQAEgLAAgMQAAgOgLgSQgJgPgLgKIgoglQgGgGgIgOIgTgdQgHgLgGgQQgIgSAAgLQAAgPAIgJIASgPQACgBAKgGQAHgFAAgEQgCgMACgGQACgNABgEQAEgJADgTQADgVADgKQABgLABgDQABgCAFgKQAAgDABgBQACgEACgBIAAAAEAfpAiIQADgBADgCQAJAAABAIQAAAAgBASIAAAaQAAAVAAABQABAJAGALQACAEAHAIQAHAHAAACQADAIABAQIAEAZQABAHAMAKQAGAEAAANQABAHAAAQIAAAXQAAAEAMALQAIAFAEAMQABACAGATIAHAUQAAAAADAJIALAAQAJABADAMQAEARADAEIASAWQAAABAAACQABACACACQADADAAABQAAACADACQAHAMAFAEQAEAEARAHQADABAPAMIASAHQAFABANAOIAIAHIADAGQAAAAADACQACACAAADIAAA3QAAAKAIAIQAGAMAAAhIABApIAAADQAAAHgCADEAftAiCQgBACgDAEACxZ6QAAAGACAFEAs9AryQAGgKAEgFQAEgDAEgIQAFgJAAgCQgCgNADgRQAFgRACgIQADgFAAgBIAAgWQAAgVACgHQAAgIADgRQAEgTAAgIIANg1QgDgaAVgdQAKgTABgFQADgUACgFQACgDAGgIQAGgIAFgCQAJgIAMAAQAIAAACABQABABAEALQAEALAAAKQAAAIgDALQgDAFgDAJQgKAbAAAMQABAUgEARQgCAKgHAXQgHAaABAQQAAANgDAWIgUAZQgGANgBAGQAAACAAAPQAAAPADAHQACAGAAAXIAAAcQAFABABAIQAAABABABQABgJgBgEEAs9AsFIgCgQQABgBABgCEAs9AsFQABgLgBgIEAkDAsDQgBAFgBAIQgDASAAAeQAAAFAAAjQABAGAIAHQAPAJABACQAPAOA6AkQASALACACQAEADACAFQADAFACAEQADABAIARQADADAIAJQADAEACACQACAAALAPIANASQADAEAGAMQAGANADADQAHAJAKAIQAFAEAJAIQAHAGACAFQACAEAFAMQACACADAGQADAFAHAAQAEAAAMAEQACABAHABQAGAAABACIAPAOQAEAEAaAUQASAQAFAIIAPAIIAMALQAGADAJAGQAIAEAHAAQAJAAAEgIQABgCACgLQACgIADgDQAEgEADgEQAFgGAFgDIAIgFQAHgKAKgIQAUgUABgCQAFgIgDgVIADgIIAAgHQAFgDACgFQABgGAAgWQAAgVgFgXQgGgXAAgNQAAgEAAgEQAAgFADgEIAFgFQAAgEADgDIAKgSQAEgLADgEQAdgmAFgNQAFgMABg0QABgbABgR");
	this.shape_8.setTransform(344.2,360);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_8},{t:this.shape_7}]}).wait(1));

	// land
	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFCC").s().p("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GIAYgKIAVgKIAYgLIAWgJIAQgFQACgDAGgCIAKgBIALgFQAJgEAJgFIATgJQASgGAZAAIANAAQABAGAHAAIAMgBIAIADQAAAAABgBQAAAAABAAQAAAAABAAQAAAAAAAAIAEgGIAPgEIAHgEQADgCAGgBQAHgCACgGIAFgKQAEgIAIgGQAEgDANgEQAOgGAFgFIAPAAQAJAAAZAFQAbAFAJABIAQgCQADgBACgEQAGAAgBgCQgBgEAJgCIAFgBQADgCAKAAQAJAAAQAFIALAFQAHACAEAAQAHAAAIgDQAJgDAHgBQAIABAOAJQAPANAJADIAaAHIAaAJIAOAAIAIADQADAAADACQAKAEAbALIAiARQAMAIANACQALACAOAEQAGAAAFAFIAOAEIAQAJIASAJQAKACARAJQADABAGAGQAIAGACAAQANADABAJQABAPACAMQACAIAAANQAAAQgBADQgCAHgGAEQgEAEgJACQgIAEAAAMQgBAIAJAGIAVAOIADACQAAABAAAAQABAAAAABQAAAAAAABQAAABAAABQAAACAKABQAKAFAKAJQAIAIAPAUQAPAQAQABQAGAAACgCIAGgNQAFgHALgBQAOAAAMAIIANAIQAHAAANAIQALAFAKABIA4AEQAKAAAOAEIASAIIAGAEIAKAEIAZAFQAHAFAMAYQAEAKAHAEQADAEAIgBIAxABQAOAAAagFQAGAAANAEIADAAIAIgEIAAAAQAFAEAIACIALABIAugDQAFAAALgDQAKgDAIAAQAIAAAFACIAbAQIAHAGQADADAIACIANACQAHAAAPAFQAWAEAQANQATAPAGAXIAPAtQAAADAGAIIAHAJIAPAOQAGAPABAcQgBADAGAGQADAEAEABQAFACARAAIANAAQAFAAAJgEQAKgCAUgBQAsgNAIgDQARgEAIgFIAVgIIAxACQAGAAAwgLQASgDAIAAIAXAAQAYAAAHABQAKAEAKANQAHAKALACQAFABATABIAdAAQAOAAAMACIA2AFQAFABAIgBQAGAAADAGQADABAGAGQADADAEABQAHACAEAEQAJAFANABIAbACQAaACAgAFQAtAFAXAKIATAJQAKAHALAEIAQAIQANAFAHAFQADADADAFIADAIQAGAPAFADQAaAIAUACIAUAFQAQAEALAAIAzACIAWgBQAPAAAGAFIAJADQAGACABAEIAHALIAEAHIAGAFIAMAJQAFADAGAAQAHgBANgEQAMgDAJAAQAMAAALADQAHACAOAGQAEACAvADQAMAAAsAHQAYACAXAMQAXAKAmAUIAVAJQAMAHAKAGIAZASIATANQALAHAMABQAHgBAOAEIAegGQAWAAAHgEIAUgHIARgLIAKgDIAKgHQABgCAHAAQAEAAADgEQAFgCAVgJIAcgSQAUgOAKgEIAegNIAZgNIANgGIACgFIAGAAIADgDQAIgLATgHIAHgGIAGgBQADgCAEgJQACgGAMgKQALgMACgEQACgFAQgQQAEgGASAAQALABALADQANAEAIAAQAFAAABgBIAIgFIAIgFQAKgHABgRQgHgmAhAAIALAAQADAAADAIQAFAGAEAPQAAADADAEIAGAIQADADAMACQAPACACACIAHAHQACABAAAIQgCAKAHAIQAHAHAMAAQAGAAAJgGQAHgIAFAAQAKAAAHAKQAIAJAHAAQAIAAACgBQAFgCAFgHQAHgJAKAAQAHAAADABIAJAIIAIAFQACAFAHAAQACAAAIgJIAIgMIADgXQARACgBgTIgBgdQALAAANgEIALgFIAHgGIAAgSIgoAAQgGACgHADQgHAEgFAAQgLACgNAGQgDACgxAIQgJACgSgBQgRgBgKACQgXAEgdAAQgEAAgDgBIgFgFIgGgCQgDgBAAgDQAAgKAcAAQATgBAOgEQAGgCAKAAIAVAAIAngGQAMgDAYgIQAVgJAOgBQAfgDAHgEIASgHQAJgEAKAAQAJAAAPADIAbAGIACABIADACQgDAEAIgCIAIAGIAKAAIAJAJIALAJQAQANAOAFQAEABAMAIQAIAGAJgBQAOgBAaAFQAJAAABgBQABgCADgMIAHgHQAAgFADgCQAIgGALgBIAUAAIAOgBQAIgBAFADIAFAGQACAAACADIAAAHQAAAEADADQABAAABAAQAAABABAAQAAAAAAABQAAAAAAABIgBABIACAHIAGALIAPATQAPALADAEQAEAFAVALQAJAGASAGIAZALIAcAPQADACAKALQACADAMAGQAQAJAGAHIAKALIAHAGQAXAZAUAFQAIADArAAIAZAAQAJAAAJgGIAJgGIADgEQACgFADgCIANgOQAYgZAKgEQAHgCAjAAIAeAAQAFAAAJAGIAQAFQAXAJAbACIBuAEQAWAAASgCIAOgCIAPgKQACgBAFAAIAEgDQACgCAGgCQAHgCAAgCQAAAAAAgBQAAAAAAgBQAAAAABAAQAAAAAAAAQABAAABAAQAAAAABAAQAAgBABAAQAAAAAAAAIAHAAIASgGIAPgIIAIgDQAFgDADgEIAhglIALgMQAFgGAIgBQAIgJAPgGQBDgwARguIACgEIADgCIACgGIAGgDIABgGIAFgEIAFgFIASgbQAAgMACgCQABgFAKgKIACgEQAGgGACgGIAGgLIALgWQABgFAKgQIAFgKQABgEADgEQAIgJABgNQAEgIAAgDIAAgIIACgEQAEgKgDgRQgEgZANgYQAOgaAFgMQADgKACgMIADgbIABgUQACgIAFgJIAKgVQAEgKAAgQIAAgaIAEgiQABgQAFgKQASgjAHgEIACgEQAAgBAAgBQAAAAABgBQAAAAAAAAQABgBAAAAIADgCIACgDQAFAAACgHIAAgLQgDgZAagTQAMgJACgEQAHgHgBgLIAAgUQAAgDACgJQAEgJADgDQAVgZAAgOQgEgUABgGIAAgMQgBgDAEgMQACgIAHgGIANgMIAQgRIAAgBQAIgKABgKIADgCIABgDIANggQAJgOAFgWIALg4QAFgXAOgWIAXgnQAGgKAGgJQAFgHACgFQAAAAAAgBQAAgBAAAAQABgBAAAAQABAAAAAAQABgBAAAAQABAAAAAAQABAAAAgBQAAAAAAAAQADgFgBgGQABgGACgDIAEgFIAFgWIACgOQAAgFACgEIAEgIQADgbACgGQAHgXAPgNIAVgUQADgDACgFQACgDAIgGIALgQQATgSAIgGQAVgNADgFIAFgUQAEgSABgFIgBgOIgHgQIgJgTQgEgJgCAAQgCgDgDAAQgCAAgBgGQgBgFgCgCIgHgLIgKgQQgBgBAAgMQABgVAKgTIAMgVIAAgVQgFgbACgNIADgQIAAgEIADgMIAAAAQADgUAAgMQAAgOgCgFQgBgIgKgOIgIgUQgEgIgKgNQgGgGgagPIgIgGQgFgCAAgBIgDgEQgGgHgBgCQgBgCAAgIQAAgJAEgGQADgIAEgEQAGgGAHgTQAGg0AGgPQABgCAEgCIAEgDIAEgRIACggIANgcQAKgYAAgNQAAgWgFgIQgPgVgFgFQgOgPgGgPQgHgRAAgEIAAgRQAAgRADgHIAIgHQAAgHADABQABAAAAAAQABAAAAAAQABgBAAAAQAAAAABAAIACgEQARgZADgBIAHgMQABgEAIgFQAKgKAQgKIAXgQQAEgCAFgHQAGgJAHgHIALgJQAEgDgBgGQgFgNAAgFIAAhFQAAgKgIgHQgHgHgHgDIgVgLQgPgIgMAAQgSABgHAEIgFABQAAAAgBAAQAAAAgBABQAAAAgBABQAAABgBAAIgLAKQgIAFgSARQgMAMgIAAQgVgDgIABQgKADgDADQgFAEABAJQgBAHAIAJQAHAKAAAFQAAAJgFACQAAAAgBAAQAAAAAAAAQgBAAAAABQAAAAAAABIgCADQgDABgCAEQgEADgDAIIgTAAIgQAEQgCgBgPAKIgMALQgIAFgJAAIgMgBQgDgBgEgFQgDgEgBgIIACgPQAAgTgCgGQAAgCgFgDIgFgCIgGgDQgEgEgCAAIgagDQgDgBAAgJIAAgOIgHgbQgFgNgMABQgKAAgCAEIAAATQgBAaAIAGIAEAEQADACAEACIADADIAIADIATAPQAHAGALAPIAAAUQgEgCgMAAQgOAAgEgEQgNgKgMgLIgcgRIgOgIIgPgEIgOgGIgJgEIgHgFQgEgDgEgCIgHgCIgKgLIgKgJIgEgIIgIAAQgMAAgIgBQgEgCgEAAIgKgCIgHADIgIABQgHACgIAFQgDADgTAIQgPAHgGAIQgVAWgJAOQgbAggQAPIgOAMIgMAHIgIAIQgLAJgHAJQgKAJgDAKQgFAKgEAUQgCARgGAJQgEAHgKAIIgKAGQgGAEgEAAQgJABgVgKQgYgLgIAAQgQAAgHARIgJASQgFALgEAFQgPARgGAEIgFABQgFAAgBADQgCACgNAAQgLAAgGgCQgIgDgHAAQgQAAgIAFQgKAHgOABIg2AFQgrAAgJADQgDACgEAFQgFAHgIAFQgKAEgGAIQgFAEgFAAIgFAAIgDgDIgLgEQgDgBgDgCQgCgCgEAAIgOgCQgTAAgNANQgIAHgEABQgCABgPAAQgRAAgDgBIgjgQIgXgKIgVgIQgKgFgOgKQgGgEgQgTQgGgHgPgMQgSgNgFgGQgGgIgKgQIgMgVQgbghgLgSQgDgFgDgFIgGgFQgIgDgBgCQgBgDgIgDQgJgEgFgDIgEgGQAAAAAAgBQgBAAAAAAQgBAAAAAAQgBgBAAAAIgCAAIgRgGQgDgEgRgEIgbgGIgKgDQgHAAABgCQAAgEgIgBIgbgNIgYgLQgKgHgNgDIgNgGQgCgCgDAAIgIgGQgbgZgMgIQgTgMgJgCQgJgDgOABQgoACgOgHQgPgKgCgDQgDgCgRgDQgGgCgTAAIgPAAIgDAAIgBAAIgGgDIgIAAIgKgBQgHgBgEABIgSAAQgMgDgJAAQgNAAgGAEQgCABgLAPIgQASIAAAZIAEBUQgBAMgDAHIgUAXQgFAEgEATIgFAPIABADQAAAEgEAAQgEAAAAAaIgGACIgBADIAAAFQgDAAgBACQgFAFgLAFQgNAFgLAAQglAAgBgDIgBgBQgaABgkARQgKABgFABQgGABABADQgGgCgDAEQgGAFgIAEIgMAHQgHAFgqAYIgWAJIghAEQgRAAgCgCIgVgRQgWgPgTgGIgXgDQgQgCgHgGIgLgGQgFgDgGgGIgEgEQgBgCgDgBIgKgFQgagOgMgMQgKgLgPgdQgOgYAAgbQABgNgJgGQgHgIgBgKQABgPAFgEIADgDQABAAAAAAQAAgBABAAQAAAAAAgBQAAAAABgBIAAgMQgBgQgFgGQgHgIgQAAQgSAAgGAFIgOADQgCABAAAHQAAAFACAGIACAIQAAAFgBACIgDAGQgGAFgMAAIgRgCIgGgCIgDgDQgDgBgHgBQgBAAgJgOQgMgOgBgHQgOAEgHgBIgOgKQgFgEgLggIgHAAQgDAGgBAKIgNAAQgBAAgBAAQAAAAgBAAQAAgBAAAAQAAgBAAgBIgBgDQAAgBAAAAQAAgBgBAAQAAAAgBAAQAAgBgBAAQgDAAABgGQACgHgCABQAAgBgBAAQgBAAAAgBQAAAAAAgBQgBAAABgBIAAgCQAAABAAAAQgBAAAAAAQAAAAgBgBQAAAAAAgBIgDgEQgFgHgIAAQgHAAgBAAQgCABgDAGIgDAOIgSAAQgFgDgKAAQgOgBAAAKIABAbQgDATgCADQgEAEgKABIgOAAQgHAAgMALQgLAIgDAIIgIAKIgHAFIgJAJQgEACgHAAIgQgCIgIgEQgKgEAAgEQABgCACgFQACgGACAAIAEgEQACgEAGAAQAEAAACgBIABgCQADAAABgEQAMgDABgGIgDgCQgJAAgHgCQgOgEAAgLIABgJQAUgCAmgCQgCgIgGgGQgGgEgHAAQgFAAAAAEIgRAAQgVACgCACIgUANQgNAGgNgBQgLgBgNACIgbAFQgFABgFAEQgDADgBAFQgEAGgEACQgCABgLAAIgigEIgXABQgFAHgDABQgFAEgHAAQgNAAgHgJQgHgJgBgNQABgFABgDIAGgFQAIgPAJAAIAOAGQANAEAEAAQAIAAAJgGIALgOQADgEAFgNIAFgHQAFAAgBgCIAOAAQABAAAEADQADADABAFQADAFAFABIAIAAQAGAAAHgCIAMgEQAKAAAVgDIAaABIABAAQAEgBAGgDIAHgIQADgGAAgGIAAgEQAAgBABgBQAAAAAAgBQAAAAAAgBQABAAAAgBIACgCQACgKANgJQAEgEAVgGIAjgFIAMgEQAFAAAFgFIAFgMQAAgFgBgCQgCgBgJAAQglAGgIAAIgmgCQgGgBgOAFIgPADQgIgDgEAAIghAAIgOAHQgOAFgEAAIgxAAQgagIgJADIgOABQgDAAgFgCIgFgDIgOgIQgHgCgIgBQgGAAgHAIQgHAHgFAAIgFgBIgFgFIgHgDQgEgCgBgEIAAgDQgDAAgDgGIgCgFQgCgDAAgNQAAgNABgDQADgGANgDIAKAAQADAAADgDIAGgJQABgCAGAAQAIAAABABIAJAGQAJAJAPAAIASgDQAJgDACgKIAAgLQgBgFAEgEQAHgIAIAAIAAgGIgHgMIgLgLQgJgGgUACQgIgBgGgGIgGgIQgOgRgLAAQgGAAgCABIgGAFIgKAHQgCABgGABQgQAAgLgJQgKgJAAgNIgDgOIAAgPIADgdQgHAAgHgGIgGgFQgFgGAAgEQAEgLAAgDQAAgSgPgBQgZgFAAgKIAAgFIAJgGIAHgIQAEgDAFgCQARgKAWgGQAPgEADgYQABgJAAgmIAAgmQAAgDgDgGQgDgEACgEIgGAAQAAAAgBAAQAAgBgBAAQAAgBAAAAQAAgBAAgBQAAAAgJAAIgeAAQgTAAgLgIQgEgDgBgGQgDgGgDgDIgKgKQgGgHgEAAQgCAAgHAKQgGAKgLAAQgJAAgGgHQgGgIAAgIIgBgZQgBgJgLAAQgFAAAAABQgBAAgDAGQgDADgIAAQgGAAgCgCQgBgCAAgHQAAgFAEgEQADgEABgDIgEgJQgOAEgGADQgLAFgGAKQgGAJgIAGIgJAFIgMADQgIAAgPgFQgHgEAAgDQADgLgFgHIgCgFIgGgFQgLgNgQACIgJAAQgEgDABgEIgIgGQgHgFgBAAIgHAAIgKgFIgMgGIAAgGQgBgGAEgHQALAAAEgBQABgRABgEQACgEAIAAQAIAAAFADQAGAFANACQAAgFAEgFQACgEAMgHIAMgLQAGgIAAgKQAAgOgNAAQgLABgFAIQgFAJgHgBIgFAAQAAAAgBAAQAAAAAAAAQAAgBAAAAQgBgBAAgBQgDgHAAgEQgEgSAAgJQgCgfAEgNQAFgbAZAAQAIAAADADIAMALQAEAFADAIIAHAJIAEAIIAFADIAHAJQADAFABAMIAJAOQAFAIAAAIQAAAHgEAGQgEAEgBAFQAAAGANAMQABADAFAHQAIAGAGAAQADAAACgEIAGgKQAIgSAIAAQAEAAAJADIA5ACQARAAAPgHQAMgGAjAAIAAgJQgFgJgLABIgWgEQgIgDgEgEQgEgCgEgIQgEgEgFAAQgYAHgDgBQgJABAAgGQABgNgBgGQgBgFgHgEQgFgDAAgIQAAgFAEgEQADgDAAgEIgBgJIgpADQgIgBgEgFQgEgGAAgMQAAgKACgFIAFgTQAFAAAJgJIASAAQAEAAAPgMQADgDAFgCIAHgDQAGgDgBgMIAAgRIAYAAQAHACACADIACAJQABAAAAAAQAAAAABAAQAAgBABAAQAAgBABgBIACgDQAAAAAAAAQAAAAABAAQAAgBAAAAQAAgBAAgBQAEAAACgDIACgIQAAAAABgBQABAAAAgBQABAAAAgBQAAAAAAgBIACgEIACgPIAAgKQgCgEgGAAIgHAAQgDABgEAFIgJAKQgBACgJAAQgIgBgGgFQgHgHgGgBQgHABgGgCQgMgCAAgOQAAgHAFgDQAEgFACgJQACgKAAgcQAAgWgPgJQgCgCgDABIgEABIgGAAIgDgCQgLgIgBgEQgEgEAAgGIABgJQgBgFgCgDIgIgFQgEgEgKgDIgJgDQgGgCAAgGIABgFIAFgCIANgGIACgDQAEgCADAAIAPgCQADgCADgDQAFgHABgEIACgGQAAgJAEACQACABgBgGQABgGAFAAIAIgKQACgBADgHQABgFAAgLQABgHADgDIAWgSQAQgPAAgIQAAgGgBgCQgDgBgLAAQgJAAgSAEIgmAKIgmAJQgTAEgPAAQgYAAgOADQgKADgFADIgLAFQgWANgHADQgIABgbAAQgeAAgGgCQgPgFAAgUQAAgOADgIQAIgPAEgPQAHggAAgaQAAgTgCgHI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gEABgJIAAgJIAFgEQADgEABgNQgBgYgvAAQgUAAgGAFQgGADgBAKQgCAMgBAAQAAAVgGAIQgIANAAAEIAAAOQAAAJACAFQADAFAAANIgCAQQgDAIgLAAQgRgBgGgNQgGgPgFgIQgBgDgJgEIgMgEIgPgEQgGgBgCgBIgDgFQgIgIACgVQAAgYgDgHQgNgUgDgIQgEgKAAgQQAAgiACgQQgBgIAEgNIABgHIABAAIABgFIAAgBIAAgBIADgBQAAAAABAAQABgBAAAAQABAAAAgBQAAAAAAAAIABAAIADgEQAJgBACgDIAAgYQAAgQgBgHQgEgNgIgKQgGgGgFgMQgLgLgBgDQgLgRgEgEIgMgMQgBAAAAgBQgBAAAAAAQgBAAgBgBQAAAAgBAAQgJgPgFgDQgMgKgMgCQgLgBgDgKIgKgLQgHgHgCgDQgCgGgMgEQgNgFgFgMQgEgKgDgMQgDgKgJgBQgKABgEgBIgJgCIgIgHIgBgBQgHgFgBgEQgBgEAAgIQAAgdAdgNIAVgKQAOgKAEgLQABgIALgOIAJgOIAIgQIADgTIAEgKQAHgTAHgCQADAFAMAJQAHAEAOAAIApgBIALgBIAHgFIAMgQQAGgMAFgEQACgEAFAAQADgBADgEIAUgIQANgHAEAAQAJAAAHAEIAIADQAJAEAEAAIAEgCQAEgCAFAAIARAAIAZABQAFACATAOIAQASQAFAFAFACIAEACQABAAAAAAQABAAAAABQABAAAAABQABABAAAAIAOAEIAPACQATgDAJAJQAEADADAJQADAFAEABIAbAAIARgBQAKAAAFADQAAAAAAAAQAAAAABABQAAAAAAABQAAAAAAABIAHACQAAAAAAABQAAAAAAAAQAAABAAAAQABAAAAABQABAAAAAAQABAAAAABQABAAAAAAQAAABAAAAQAAADAHABQAEADAQAIIAUANQANAJAEAGIAFALQAFAIAGACQAKADAGAMIAKACQAIACAEAFIAiAAIAAgSIgGgIQgEgFgEgDQgHgCgDgDQgEgCgBgIQAAgJALgKQAIgGASgBIASACQAEABAEACQABACAGAAIAMgCQACAAADgDIAIgHIACgFQAAAAABgBQAAAAAAAAQABAAABAAQAAAAABAAIAAgCQAAgBAAgBQAAgBAAAAQABAAAAAAQAAgBAAABQADAAADgGIABgJQAAgEgEgPQgEgHgGAAIgNgCIgGgCQgJADgEAAQgIAAgIgFQgGgGgMAAIgVAEQgGAAgHgKQgEgDgFAAQgKABgDgBIgOgDQgFAAgBgEQAAgEACgGQABgIgBgCQgCgJgMAAIgVgCQgBgOgCgHIgFAAIgCgEQgHgHgGABQgFAAgFAHQgDAFgBAFQgEAGAAAFQgBAOgHAAQgHAAgGgJQgDgIAAgHIAAgIQAAAAAAgBQAAAAABgBQAAAAAAAAQABAAAAAAQAAABABgBQAAAAAAAAQAAAAAAgBQAAgBAAAAIgBgKQAAAAgBAAQAAAAgBAAQAAgBgBAAQAAAAAAgBIgEgCQgFgBgOAAQgGAAgBABIgHAGIgEAHQAAACgDACIgNABQgIABgDgCQgEgCgDAAIgFgBQgJgEgPAAIgIAAQgBAAAAAAQgBAAgBAAQAAAAgBAAQAAAAAAAAIgDAEQgIAGgGAAQgCABgSgLQgSgLgNAAQgMAAgIAFQgDABgIAAIgNgBQgpAAgIAEQgFABgNAIQgFAFgFADQgFACgFgBQgLgCgMAEQgNAEgLAAIgYgEIgNAAQgBABgIAGIgLAJQgIAGgEAAQgGAAgCgDQgCgBABgHQAAgLAEgDQANgHABgEQgBgLgDgEQgEgEgMABQgYAAgNAPQgDAFgDATQgBAPgMAAQgEAAgIgEQgDgGgHABQgFgBgJAHQgJAHgFgBIgFgJIAAgeQAAgIgCgEIgGgLIgFgMQgEgTAAgKQADgLAAgJQAAgRgIAAQgSAKgCAAQgJgBAAgQQgBgGABgJQAAgPgJgTQgEgGgLgBQgKgBgCgGQgDgPgBgDIgDgKQgFgHgDAAQgGAAgDADQgDAEgGAAQgLAAgCgHQgCgEAAgQIADgQIAAgGIABgCIAAgMIABgYQACgIAPAAQAIABAMADQAEAAADAGIAJABQAGAAAFgDQAGgFAJgBQAIAAABACQABAGAGAEQANAIAEAAQAEAAAOgUIALgOQAHgMAAgEQAAgDgGgOQgCgFgEgCIgJAAQgGAAgCABIgIAEIgWAAQgoABgFgFQgKgIgFgDQgMgGgEgBIABAQQAAAKgDAEIgJAEQgGAEgEAEIgGAHQgDACgFAAIgEgCIgJgJQgJgOgDgCQgHgFgFgKIgKgQIgFgQQgDgKgIgKQgBgHgDgCQAAAAAAgBQAAAAgBAAQAAgBAAAAQAAgBAAgBQAAAAAAgBQAAAAgBgBQAAAAAAgBQgBAAAAAAIgEgIIgDgGQgBAAAAAAQgBAAAAAAQAAAAAAgBQAAAAAAAAQgJgNgFgFQgHgEgMABQgOABgKAAQgLgBgGgEQgEgDAAgDIgGgUQgCgEgDgSQgCgNgJgPQgFgKgFgBQgDgCAAgHQAAgGADgEQADgFAAgEQgGgBgGgEQgHgEgHAAIgYAAIAAgkIAGgHIAAgFQAAgKgNgGQgHgDgPgBQgJAAgJgGQgMgIAAgOIAAgIQAFgCACgDQACgDAAgLIAAgVQADgMAAgDQAAgJgDgDQgIgHgEAAQgQgEgDgLIgCgbQgCgSgQgNIgTgRQgOgMgLgEQgJgDgWgEQgHgCgIgIQgFgGgCgFQgGgUgGgIQgKgOgKgEQgFgCgBABQABABgJgGIgTgOQgDgDgDAAIgFgEQgLgHgKgPIgPgYIgZgkQgDgFAAgDQgCgCAAgFQAAgHACgEIARAAQADADAIACIAGAGQAEAEACADIAIAOQADAIAGAAIADAAQAAgIAEgIQACgIAAgHQAAgTgGgIIAAgRIAMgBIgCgLQABgBAAgBQABgBAAAAQAAgBAAAAQAAAAAAgBQgBgFgBgEIgCgBQgDgDgGAAQgFAAgDAEIgEAGQgBABgFAAQgQAAADgsIgDhJQABgDADgDIAEgEQABgJADgEIAGgJIAOAAIAAAEQgEAAAAAEQAAALAJAdQAGgCAEgIQACgLACgFIAGgLQACgGAAgIQgCgVAFgKQABgDAIgIQAGgIAAgEQAAgOgJAAIgHAEIgGAFIgFAFQgCABgGAAQgHAAAAgJQAEgJAAgGIAAhDQgCgSAKgUQAEgLAHgFQAFgEgBgNIAAgJIgCgHIgBgCIgJgPQgSgcAAgMQAAgLADgFIAPgNQAGgGAAgNIgBgXQABgNADgHQADgHAHgDQAIgFAPgBQAKgDABgNIgIgUQgFgLAAgRIAAgSQABgFACgCIAFgEQAFgGABgJIAAgHIAAgHMAzrAAAIAAAGQgCASAJAPIAHAEIADAIIABACIABADQAAAAAAABQAAAAABAAQAAAAABABQAAAAABAAQAFABgDAFQAHAIALAWQAKAXAFAGIAXAdQAEAFALAJIALAPQABADAGABQADAEADAEQAEAHAHADIAgALQAYAHAUAIQATAHARALQAEACAEAEIAHADQABACAIgCQAIgBgBADQAAAEADABIAHgBIAHACQAKAEAGAEIAJAOQAHAGAIACIAkAOQAKAEAZADQAQADACACQADABAAAKIAAAHIgDAEIgEAMIgDADQgBADAAADIgBANIgCALQgEAGgDAQQgEAKgEAFIgBADIgEAAQAAAAAAABQAAAAAAAAQgBAAAAAAQAAAAgBAAQgBAAAAABQgBAAAAAAQAAAAgBAAQAAABAAAAIgBAAQgOAFgNAHIgWAGIgLAHQgGACgGAAIg1AAQgPACgCgLQgDgmgEgHQgLAAgDALIgEAOQgFAHgBAAIgIABQgKADgIAAIgcgFQgNgHgLgCQgdgIgfABQgXACgNgBQgLgBgHADIgNAGQgNAFgOANQgLAKgDABQgFADgMABQgQgBgUgGQgTgIgPAAIgaABIgWAAQgFAAgBACQgEAFgHADIgLAHQgFADgEAFIgJASQgDAEgIAZIgPAdQgEAIgFAEIgKAGIgHAHQgBABgDADQgEAAgCACIgBADQgDADgDAAIgEAGIgDAIIgJATIgGAKIgFABIgEAEQgDACgHAAQgJAAgFABIgZAHQgRACgGAFQgIADgFAPQgGAMgKAAIgOAAQgEAAgEAEIgNAFQgKADgCADIgGAFIgLAKIgUARQgHAGgMAMQgNAQgFADQgLAIgKANIgRAVIgQAPIgNAMQgBAIAAAAQgEgFgCAFQgDAGgBABIgMAHQgGADgEABQgMgCgCAHIgYAwQgBADgNAMIgVARIgHAAIgBgHIAAgEIAFgGQADgDgBgIIABgQIAAgGQAHgPAEgGQAEgEAFgFQADgBAAgGIgGgbIgCgiQAAgNABgDIAMgJIAJgJQADAAADgBIADgGQABAAABAAQABAAAAgBQABAAAAgBQAAgBAAAAIAcgNQARgHAKgGIAEgDIAIgIIAQgNIARgHQAFgDAJgBIAegIQAOgGAIgGQAGgGABgIQAAgGgGgHQgFgHgEgBQgJAEgHABQgLAAgLADIgZABQgOABgFAFQgHAIgIAEQgIADgMgBIgxAAQglABgQgBIgLABQgEAAgDgCIgGgFIgBgCIgHgKIgFgCIgBgDIgCgEIgBgMIACgLQAFgNAAgDQABgBgcgRIgLgGQgDgEAAgHIgCgFQAAAAAAgBQAAAAgBAAQAAAAgBgBQgBAAgBgBIgPgHIgGgBQAAgBgBgBQAAAAAAgBQAAAAgBAAQAAAAgBAAIgFgDQgEgBgVABQgVACgOgEQgOgEgMgBIgJgDQgLgCgQgBQgQAAgOgFIhAgbQgsgBgPgIQgKgHgBgNQgBgGABgQQABgPgDgMQgEgPgJAAIgEAAIgEAEIgEADIgBAEQgDABgFAEIACAiQAAANgBABIgGAEIgGAHIgIADIgTALQgNAGgUAMQgDACgDAFIgGAEIgQAAQgKgBAAADIguAAIgZgCQgKgBgBgIQABgJAAgFQABgfgLAAIgqAQQgMADgIAIQgRAOgEAEQgFAIgFARQgBAJgEADIgJAFQgIAAgDABQgIACgDADIgHANQgDADgGAFQgNAHgbABQgTgBgEgBQgOgEgFgFIgQgJQgIgEgLAAQgQAAgCABIgZAKQgDAAgGAGQgGADAAACQgEAFABAQQAAAbATAKQAFACALAMQAHAJAMABIAAAVQAAAEgIAHQgHAHAAAHQABAEABABIAIAGIAFAEQACABAAAGQACABABAFQADADADAAIACABQAEABAJAHIALAAQACgGABgPQAAgCAGgHQAEgGAFAAQAJAAADAEQAEAEAAAOIAAALIgHAIQAAABAHAIQAFAFAGAEQAHADATAEQAQAHAFAGIAJAPIAPADQAMAIAFAOQABAJADADQAHAHABAEIACANQAAAEAHAFIAMAHIACgBQACAAACAEIAEADIAAAFQAAAGgEACIgHACQAAAHgCACIgLAAQgKAAgDgCQgDgCgIgMQgGgSgEgHIgRgBIgBgCIgBgCQAAgBAAAAQAAAAAAgBQgBAAAAAAQAAAAAAAAQgCAAgBAAQgBAAAAAAQgBAAAAgBQAAAAAAgBIABgDIgOgYQgTgTgFAAQgZgDgMAAQgMgFgCAAQgHgBgGgJQgJgLgDgCQgFgDgNAAIgnACQgIAAgCAEQgCADgCAAQAAAFgFACQgDAIAAACIACANIAHAJIAHALQACAFAAAEIgBABQAHgBAMAFQANAGAFAFIAWATIAEABQAEACAEAIQAJAIACAIIABAVQgBAOAIAGQAKAHAAAKIAAAKIgJAHIgJAIQgDADgHAAQgFAAgFgFIgOgNQgPgMgDgJIgBgRIgCgIQgBgCgFgCQgMgJgLgPQgFgHgIgRQgBgEgIgKIgFgGQgEgHgCgCQgUgNgEgCQgDgBgcAAIgcAAQgIAAgFAEIgGADIgEAGIAKANQADAHACAMQAAADALAOQACAEAEAMQABAEAEAEQAFAFACAAQAGADAOAKIANAJQALAHAHAAQADAAADgBIAHADQALADAAAHIgCAOQAGAAAOAEQAEABAFACQAHACAAAGQAAAIgKACIgTAAQgYAAgCgCIgKgIIgPgDIgUgHQgPgEgMAAIgWACQgFAAgFgFQgFgFgDAAIgFgaIgIgWQgBglgGgSIgOgWQgDgEgJgGIgNgHQgYgUgMgGQgCgBgFAAIgHABIgNgGQgHgEgFgGQgFgIgDAAQgTgJAAgdQgEgCgDgFQgIgDgDgDQgIgFgNgNIAAgLIAFACQAHAAAEgCQAIgDAIgPQAIgOAAgWQgGgagPAAQgFAAgMAKQgDABgIAPIgFAJQgFAGgEgBIgEAHIgOAIIgQAJQgKADgPAAIgLACIgGADIgBADQgBAAAAAAQgBAAgBAAQAAABAAAAQAAAAAAAAQgBADgDAEQgCAFAAALQAAASAGAFQANALAGgEIAAALIgHAYIgEAJIgEALIACAPQAAAJgFADQgGAEgBAFIAAABIgEA6QAAALAEAHIAAAFQABACAIAHIAZAZIAIAGQAAACAFABQABABAAAFQAAACAFAAQACgBACAHQAEAFAAAPQAAANADAFQAIAIAIAEQAJAFAEAEIAHAPIAGARQgBAOACAFQABADAMAKQAGALAFAWIAFAJIAFAHIAKANIAQAHQAKAFAEAGQAFAFAKAdQADAGADACIAFADIAJAEQAFADADAEQABACABALQACAHADABQABAAABAAQABAAAAABQABAAAAABQAAAAgBAAQAAABABABQAAABAAAAQAAABAAAAQABABAAAAIAGAEIALANQAHAJgCAKQgBAGAHANIAJAOIAJAOQADAFABAMIgCAUQgBAHgHAFQgDADgNADQgHABgEAHQgJAIgJAGQgNAKgKACIgEAAQgTAAgGgSQgBgIAAgIQAAgWALAAQAQAAgBAXIABACQACAAASgOIAGgCQADAAAFgEQADgEAAgGQAAgLgGgMQgEgKAAgJQACgOgGgFQgLgGgHgBQgIAAgGgEIgFgDIgFAAQAAAAgBgBQAAAAAAgBQAAAAAAgBQgBAAAAgBIgEgGQgHgKgGgEQgGgFgKAAQgKAAgBALIgEAWQgOgBgFABQgJAAgBAPQABADgEAMQAAAEgEANIAAAfQAGgCADgCQAGAAAHALQAIANgFAMIALAAQAAgEAIABIACAMIACAJQABAOAAAJQAFAAACACQACABABAHQgBAHgEAIQgDAHgDADIgOAEQgEABgDAHQgEAEgGACQgIACgDAEIgKAIIgMAEIgCAAIgSgKIgLAAIgCACQgGACgTAAIgRAAQgGgEgEAAQgEAAgEAHQgDAHAAAFQAAAJARADIAdACQAOAAAgAQIAIAIIAKAJQAHADASACQAOADALAGIAIAHQAGAHAEAAQADAAADgDQAEgEADAAQAOABAFAZQAGAVASAAQAFAAABgDQAAAAABAAQABAAAAAAQABgBAAAAQAAAAAAAAIAAgOQADgGAFAAIAJAAQAIAAAEACIALADIAQANQAHAFAKABQACACACAFQADAGAAACIgGALIgFAGQgCACAAAFQAAALAHAIIAEADIADAHIAIAEIASAEIARADIAOAAIAQABIACAFQACAEACABQADADAIARIAEAFQADAFACABIAJAFIAIALQAEAIAEAEQAEACAGAAIARgBQAJAAACACIALAEQABADAEAEQAFAFADAAIALgFIALAAIAKABQAHAAAHAGQAEADAIANIALAUQAGASAAAFIgJAbQgKASABAIQgBAEADACIADAGIgBAHQgBAFACAAQABAAAAAAQABAAAAABQAAAAAAABQABAAAAABIgBADIAAASIACAxQAAAAAAABQAAAAAAABQABAAAAABQABAAABABQAAAAAAAAQAAABABAAQAAABAAAAQABABABAAIABAGQAAACADABIADAKIAFALQABADADATIADAYIgEAWIgBAGIgEAAQgBAAAAAAQgBAAAAAAQAAABAAAAQAAAAAAABQABAEgHgBQgHAAgTgSQgNgBgDgDIgIgJIgOgYQgCgHgEgGQgEgMgHABIgIAFQgHAFgJAAIAAgFQAAgBAAAAQAAgBAAAAQgBAAAAAAQgBAAgBAAQAAAAgBAAQAAAAgBgBQAAAAAAgBQgBAAAAgBIAAgCIgBgDIgCgEIgBgDIgBgBIgCgGIgBgFQAAgEgBgBQAAgBgFgCQgDgBgCgDIgCgIQgLgNAAgDIgDgIQgCgDgEgDQgOgKgEgCQgGgEgDgLQgBgNgBgFIgYAEQgFAEgEgBIgbACQgDAAgBAEIgCAFQgDAIgDAFQgHADgHAAIgdgDIgQABQgIACgGAHIgKAIQgDADgLABIgRABQgKABgGAEQgFACgOgBQgFgBgBADQgCADAAAGQAAARAHAHQAHAIAWAIQAGABAHAFQAHAGACAIQAEASAAAPQAAAPAFAQQAHASATACQAGABAEAIIAEANQACADAHAGIAGAEQADADAEAAQAEAAADgEQADgEABgFQAAgGgKgKQgKgJAAgFIABgFIAGgEIAEgCQAFgCAJAAQANAAALAFIAGADQAHAHAAAIIgEAUIgHAVIAAAIQADAHAKABQAGABADAEIAHAKIAAAVIgHAAQgFgEgLACIgMADIgFAFQgGACAAABQAAAEgOAAQgcgGgNAGQgEACAAAHIABALIgBAVIgKAAQgIgIgIABIgHAAIgKgDIgNgHQgIgDAAgKQgBgFAEgGQAEgIAAgEQAAgIgBgBIgGgDQgKgHgFAAQgHAEgEAAIgHgDIAAgDIgEgBIAAgPQAAgHgDgBQgDAAgCgCQgKgHgCAAIgeAAIgNgFIgLgEIgQAAIAAAJIACAMIAEANIAKAZQAOAjAGAIQASAiACAGQAEAOgBAPIACALIAAAFQAAAEADAEQgBAPAGAFQADAFAVAKQAFACACAFIAEALQAFAFAAAQQgBAOACAFQAAABAAABQAAABABAAQAAABAAAAQABAAAAABQAAAEADAJQACAEAEAEQAFASAEAHIAJAMIAAAKQABANgNATQAAADADAFQACAFAAAGQAAAFgBADIgEAGIgJAKQgDACAAADQAAAEAFAGIAJALIACAEIAHABQAGABAGAFQAEADAAAIQAAAKACACQABADAFABIAGAIQAFADAAAIQAAAMgHALQgGANgLAAQgGAAgFgIIgGgTQgDgKAAgHQgLgIgOAAIgIACQgFABgGgEIgDgcQAEgKgIACQgCAAgBgEQAAgGgBgBQgDgGgFgCQgIAAgCgBQgIgIgKgMIgRgYQgGgJgPgHIgPgEIgOgCQgIAAgLAEQgIAEgBACQgNATgEAGQgJASgDANIgDADQgCAEgBAFQgEAOABADQAAAHACADIAEAHQADAKAAAMQAAANgGAFIgEAGQgEAEgBAFIAAALQACAGgFADIAAAGIgGACIgHAHQgEAAgCgHgEggNgM9QgCgCAAgHIAAgHQAAAAABAAQAAAAABAAQAAgBABAAQAAgBAAgCIAIgGIAPAAIAAAaIgNADQgJAAgCgDgEgukgNGIgJgHQgCgFgIgFIAAgEIADgGIALgIIAFAAIAIAAQABAAAEAEQADAEABAJIgCASgA5stpQgDgBgDgKIgEgLIgFgNQACgGAAgEIAFgCIAAACQADADAAgGIgBgCQAFAAALADQAIAAABgBQABgBADgIQAAgDAEgFQACgFADAAQAGAAAJAQIAEACQAFABACADQACAEgBAKIAAAMQgEADgEAAQgMgGgEAAQgGAAgCACQgDABAAALIgDAKQgDAFgHAAQgHAAgEgEgAwPt1IgNgNQgIgIAAgMIAAgKIAGgDIABgCIACgCQAFgEAHgBQAHABACABQAEAFABAGIABALQACAHADAAIAAAYgA0auEIgNgJIgIgEQgFgDAAgEQAAgGADgEQAEgFAGgBIAIADIAGAGQABAAABAAQABAAAAABQABAAAAAAQAAAAAAABIACAEIAFAFQACABAAAGQAAAHgCACgEgidgOPQgHgHAAgDQgFgHAAgEQAAgFACgCQAAAAAAgBQABAAAAAAQAAgBABAAQAAAAABAAQAAgBABAAQAAAAABgBQAAAAABAAQAAAAABAAIAEgCQAFgEADAAQAFAAAIAIIAAAegEghXgO8QgBgEADgFIAFgHIAFAAQAGgCAFgBIAHAAQABAAABABQABAAAAAAQABAAAAAAQABABAAAAIABADIAGADIABACIgHAPQgEAFgEACIgKAAQgTAAABgNgA/wuxQgCgBAAgGQgDgHgGgFQgEgDgFgGQgIgKAAgIQABgDACgDQADgHAHgEQAAAAAAgBQAAAAABgBQAAAAAAAAQABAAAAgBQAFAEABAAIAFAEIAGADIAAALQAAAGAFAAIAHABQAHABACADIAAAIIgDAQQgDAHgCABQgCABgGAAgEglxgO2QgRgDAAgLQAAgGAEAAQACgCAHACIAJAAQAFAAACAFIAOAAIAAgNQgDABgBgCIgCgGQgEgGAAgCIAAgIIAEgEIALAAQADABAHALQALAJAEABIAJAAQAEAAAEAEIABAEIACADQACACgBADQABAKgJAAIgOABQgFAAgJAGIgMABQgVAAgIgBgA15u+QgIgJABgIQAAgDADgHQACgIAAgDQABgHADgGIAIgJQADAAANAEQAIAAACgBQADgDABgLQAAgHACgEIABgCQACgGAEgCIADgFIAIgDIAJgFQADgDAKAAQAKAAAMAEQAJAAAJgJQADgEAGgBQADgBALAAQAOAAADABQAFADAAALQAAAJgBACIgLAGQgRAGgHAFQgRAGgJABQgUABgJAGQgBABABAJQgCAJgKAAQgRgBgLAGIgLADQgGADgDAHQgHANACAMgA9FvxQAAgHAHgEIACAAQADgDABgDIAHgDQACgCAOABIADgGQACgDgBgGQAAgIACgGQASACAJgMIABgEIAFgBIAFgGIAHgDQAEgEACAAQACAAAOAKIAZADIAAAPIgUAAIgJgCQgHAAgCACQgTAPgHAKIgFAIQgBADgEACQgGABgFAFQgDAAgCAEQgFAAgBACQgBABAAAAQgBABAAAAQgBABAAAAQAAAAgBABQAAAAAAABQAAAAgBABQAAAAAAABQAAAAAAABIgNAFQgEACgDAAQgNAAAAgPgEgkagPpIgJgLQgEgGAAgIIABgKIACgDIADgJIACAAQADAAAGAEQAFAFAAAHQAAAEgDAIQgDAHABAMgA/HwDIAAgPIABAAQABgEAGgCIADgEIABAAIARAHQgDAFgDARQgCAOgLAAQgLABABgTgEgjygQjQAAgGgFgIQgCgJAAgFIgBgVIADgKIgIAAIAAgFIAQAAIAPAMQANAOgBAGQAAAHgCADIgGAFQgMALgBAGgEghkgQyIgGgHQgCgBgBgHIgBgFIAEgRIACgFIAAgFIAIAAIAHAFQADAEAAAHQAAAHgBAAQgFAAAAAHIgBARgA/MxMQAAgDgDgIIgDgJQgBgMgFgEIgKgFQgBgCAAgGIABgFQAAgFACAAQAAgBABAAQAAAAAAgBQABAAABAAQABgBABAAQAEgCACAAQAOADAHgOQAEgQAIgFIAJgFIAEgDQABgDACgDQADgFAEAAQAGABAIAGIAHAIIAHALIACAQIAAAJQAAAEgEAEIgFANIgJALQgBACgBAHIAAAJQgDAGgDAKQgDAHgHAAIgSAAQgFAAgEAEIgIAGQgFgQgBgDgA19w7QAAgEgCgCIAAhAIADAAQADgBAAgDQABgCAEAAQAJAAACAHQACADACANIADAHIADAGIAGAEQAEACAAAEQAAAIgNAHIgJAEQgBAGgGAFgEggrgRNIgDgCQAAAAgBAAQAAgBgBAAQAAAAAAgBQgBAAAAgBIAAgFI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ABgKIABgBIAEgDIADgCQADgDACgFQACgFAFgFQAFgFACgBQABAAABABQABAAAAAAQABAAAAAAQAAAAAAAAIAEAHQADAEADAEQAIALAAAFQADALAHAFQACABAHAAIALABQADAAAFADQADADAFADQAEABACAGIADAJQADAHABARIADASIgDAWIAAALIgEALgEgsZgWyIgJgEQgDgBgBgJIACgJIADgDIABgDQADgDAEAAIAGAAIAFAFIAAAbgEgrXgYCQgNAAgCgCQgEgCAAgMQAAgLABAAIAQAAQAIgBACgBQAEgBAAgFQABgIgMgDQgLgCgDABIAAgMQACgHAFgCIABAAIAPgBQAMAAACACQADACADAJQACAEADACQADADAAAEIABANQABAJgHADIgJAHQgGAIgFACIgDABIgKAAgEgk9gY/IgMgGIgIgKQgEgFgGgCQgEAKAAALIgSgKIgKgEQgDgBgEgGQgMgHgBgEQABgNgEgFQgDgEgOgIQgOgIgCgFQgDgHgBgPIgCgLQgCgFgDgDIgMgRIgFgBIgDgPQgCgHgEgCIgJgGIgQgOIgIgRQgGgNgHgCQgTgEgXAAIg/ADQgEABgEgDIgEgEQgPgGgFgHQgCgCgBgLQAAgKgCgBQgBAAAAAAQgBAAAAgBQgBAAAAgBQAAAAAAgBIABgDQgBgDABgFQAAgLgGABIAAgFQABgDgDACQAAAAAAAAQgBAAAAAAQAAAAAAAAQAAgBAAAAIgCgCQgEgIgDgCQgHgCgEgDQgEgCgIgBIgEgFQgBgCgDgBQgBAAAAAAQgBgBAAAAQgBgBAAAAQAAgBAAgBIABgCIAAgHIgIgJQgDgIgBgDIgGgGQgDgEgCAAIgHgCQgDgFgCAAIgJgHQgHgCgHgHIgSgUQgEgEgGgDIgKgEIgWgMIgNgEQgDgEgGgDQgbgQgSAAQgNAAgCABQgFABgEAKQgCAFgBABQgBgBgBAAQgBAAAAAAQgBAAAAAAQAAABAAABIAAAEQgEAIgFgBQgFAAgHgDQgBgBgIgGIgDgCQgDgDgBgDQgBgJgCgBIACgCQACgDADgCIADgBIAJgDIAHgFQAOgGAMABQAEAAAHgDIALgFIAJgGIAGgJIAOgQQAFgEAGAAIAOAAQAHgBAEgFQACgDAKAAIAcgDQAXABAMAFIABAAQAHADAFAVIADAFQADACABAGQACAJAEAHIAMAYQAHAKAPALIASANIAGAEIAPAKIADAEIAEAAIAHAEQAHAAAaAKQAKADATALQAPAIAMAAQAIABAbAFQAJABAYAFQAEAAALAJIAKALQAOASAAADIACAPQABADAIAFQAHAHABAFIABALIgFAXIAEAYQgBAOAEAHQAKATAFAPIAAAUQAAAHACAEQACAFADACQAIAFAGAGIAFAFQACADAGAAIAGgBQACAAACgDIAMAAQAMAAADABIADACQAEADADABQATADAKgBQASgFADAVIAAAdQgBAbgCAHQgEANgRABQgJAAgGgCgEg8egZ5QgIgIgLAAIgHAEQgDgBgCAEQgDAEgNAAIgSgCQABgFgEgGIgFgHQgCgEAAgGIgBgIQgIgNAAgBQgFgLAAgGQgIACgDASIgDAZIgVAAQgHgIgCgEQgCgGAAgOQAAgUAIgEQAHgGABgBIABgNIgBghQgBgJAPAAQAOAAAJAHIAIAHQAEAFADgBQABgIABgZQADgIAAgGQAAgEACgDIACgGQgBgDgDgGQgDgIgCAAQAAAAAAgBQAAgBgBAAQAAgBAAAAQgBAAgBAAIABAAIAEgBIAJAAQABAEAEAFIAJAKQAHALACARIACAUIAAArIAOADQAHACAGAEQAHAFAAAKQABALACADQADAJAPAHQAEAEAFAHQADALACABIAAAVIgPACQgOABgJgJgA726nIgHgOQgCgHgLgGQgIgFAAgJQgBgLAEgEQAHAAAJgFQABgDACgFIADgGQADgLAAgGQAAgJgDgIQgFgDgBgDIAAgLQgNgfgFABIgQAAQgEgCAAgRQAAgOACgGQABgBAAAAQAAgBAAgBQAAAAABgBQAAAAAAgBQAEgDAGgCIACgCIABgBQAHgFAFgCQALgDAYAAQAOAAAKAaIAUABQACAAAFADQADAFAEgBIAAAIQgJAIgDAFQgFAGABAMQAAAIACACIADANIAAAHIgDAGIgGAHIAAAIQAAAEABACIAIAIIAAAHQgGAAgGAIQgIAHAAAJIADARQAAAIgEAGQgGAFgIAAQgOAWgFgBQgFABgFgJgEg8PgboIgNgEIgNgKQgBgBAAgKQAAgGAEgGQAEgEAAgJQAAgGgDgEIgFgIQgHgKAAgKQABgGABgDIABgCQAGgFAEgBIACABQAFABAFAIQADAKABAPQACASgCATQAMgEAMAHQALAFAAAMQAAALgDADQgDACgKAAQgFAAgJgDgEg7xgcjQgBgCAAgIQAAgKAEgGIACgDQACgCAIAAQAAADADAGQACAFAAAHQAAAMgLAAQgHAAgCgCgA+X9LIAAgUQABgHAAgRIgBgKIADgBQADgDADAAIAGADQAEADAFgBQABAEABAPQgBAOgBAGQgDALgKADgEg7WgdfQABgGgCgBQgCgDAAgHQAAgHACgDIAAgEIABgBIAEgLIAHAAIAMAJQADAEAAALQAAAXgKgBQgJgDgHAAgEg9VgdkQgDgIAAgDQAAgGALgOQAKgPgBgHIAAgeQgCgGAHgCQAEgBACgBIADgEIABgCIAAAAIABAAIAAgCIADgIIACgGIAIgEQAHgDAEAAQAGAAAFACQAAAAABAAQAAAAAAABQAAAAAAABQABABAAAAIADAAQAEADACAFIAAAGQAAAFgEAFQgDAEAAAKIAAAYQABAOgFAJQgEAIgKACIgHgJQgDgGgEAAQgHABgEADIgDAAIAAAEIgCADQgBABgBAAQAAABgBAAQAAABAAAAQgBABAAAAIAAAFQABAHABAEIAAAKQgDABgJAAQgIAAgCgFgEgkhgfKIgGgHQgDgDgBgHIgBgOQgBgIgTgFQgNgDAAgRQAAgGADgGQADgGgBgFQABgFgDgGIgDgHIAEgGIACgDQACgDADABIAIAAQABADAAAJQAKgDAIAGQADADADALQADAKABAGQgBAKAEAHIASAAQAGAAABADIACAJQACAMAHADQAIADgBAJIgBAQIgNAAQgBgDgJgFIgGAAQADAMgOAAQgEAAgFgFgEgZ/ghAQgDgBgIgGQgHgGgGAAQgFAAgFADIgIADQgHAAgCgDQABgGgBgEQgNgLAAgDQAAgJAPgKIASgNQAkgcAAgEQAAgHgHgHIgBgBQgJgIgGAAQgJAAgRAIQgFACgGAGQgEAFgBAFQgBADgFAGIgDAGIAAADQAAABAAAAQAAABgBAAQAAAAgBAAQgBAAgBAAIgJAOQgBABgLAAQgMAAgFgGQgEgDgIgBIgMAAQgEgBgEgIQgDgIgDgBIgYAAIgBgKIABgLQAAgGAHgHQAEgFAEgJIADgMIABgDIAAAAQAEgIAGAAQAGAAAHAFQAGADAMAAIAMAAIAFgDQACgDABgDQANgBgEgDQAAgBgBAAQAAgBAAAAQAAgBAAAAQABAAAAAAIAGgBQAAgBAGAAIAQADQAHABABgIQADgOADgCIACgIIAFgFQAEgHAFgEIAPAAQgBAMAMAAIAWgBQgCALAEAEQACABAKADQAKAEAAAIIgBALIAAAOIABAFQACACAGAAIAPADQAAAAAAABQAAAAABABQAAAAABABQABAAAAAAQABAAAAAAQAAABABAAQAAABAAABQAAAAAAABQAAABAAABQAAABAAAAQABAAAAABQABAAABAAIAAAHQAAgBAAAAQAAAAAAAAQAAAAABABQAAAAAAABIADACQACAEABANQgBADAIAEQADABAFAGIAFAEQADgDgBAIQAAAAAAABQABAAAAAAQABABAAAAQABABAAABQACAFACAAQAFAKAEAEQABADAAAMIAAALQAAAGgDAAIgSAAQgKgbgBgCIgDgGIgBgHQAAAAgBAAQgBAAAAAAQgBAAAAAAQgBAAAAAAQAAAAgBgBQAAAAAAAAQAAgBAAAAQgBgBAAgBQAAgDgIgBIgNACQAAAFgCABQgEgBAAAGQAAAFABABIAIAGIAGACQADACACAHIAIAMQAFAJAAAGQAAADgCAEQgDADgEAAIgagBIgOAAQgKADgEAAgEgpyghjIgDgEIgEgCQgDgDgBAAQgSgGAAgBQgBgFAAgTQgGAAgBgEIgGgFIgBgEIACgMIAEAAIACACIADAAIAPAAQAGAJADAKQADAIAOABIALAEIAAAGQAFAAACABIgCACQgEAEgFALQgEAHgIABQAAAAgBgBQgBAAAAAAQgBAAAAAAQAAAAAAAAgEgrugiGIgCgGQgBgBgEAAIAFgKIABgBIAIgCIADABIAAgCIAFgJIAFgJQABgCAGAAQAKAAAEAHQACAFAAALQAAAHgGACIgLACQgBAJgEAEQgBABgJAAQgIgBgDgGgEg/jgiHQgMgEgCgFQgEgJAAgNQAAgGABgDIADgEIACgBQAAgBAEAAQAEAAALAKIAIAEIAAAOQAAAOgBAEgEgo5giMQAAgDgDgJQAAgCgGgEQgFgCABgHQgBgGALgEIABAAIADgCQAJgEAAgFIACgBQABgCADgLQACgGAGABIAIAAQACAAADAEIAFAGQADAEAAAFIgJANIgLALQgHAGABAIQAAAIgBgBQgDABgBACQgCABgEAAQgIAAAAgBgEgn2gjdQAAgLgEgGQgDgEAAgBQAAgCAEgEIAEgDIAGgHIAGAAIAPACIAAAHQgDADgBAGQAAAIgBABIgFAGQgDAAgEAFgEhAVgj3IgCgDQgEgCgCgBQgCgFgCgBIgGgGQgKgGgDgFQgKgCAAgCQAAgEgDgDIgHgDIgIgCQgMgEgCgCQgIgJABgHQACgLAAgHQAAgJgMgKQgKgHgGgCQgRABgCgIIAAgTQgDgJgFgIQgFgHgKgFQgLgGgDgHQgDgFgBgNQABgIABgDQAAgBAAAAQABgBAAAAQAAAAABgBQAAAAABAAIAIACIAUAAQAIAAAPgFQAHgBAFgFQACgFAEgDQAGgEAEAAIAJgDQADAAAPAHQAGADAEgBQABABAAAIQAAAGgBACQgCADgEAAIgHACIgGADQgKAJgBACQgCADAAAJQAAAOABACQABAHAJAHQACACANAHQADACAAAIQAAAGgCACQgDAAAAAGIAAAHQAAABAAABQAAABAAAAQAAAAABABQAAAAABAAQAAAAABAAQAAAAABAAQAAAAAAAAQAAAAAAABQAAAAAAAAQAAABAAAAQABABABAAQAAAAACABQADgBAAAIIgCAKQAAADgDAHQAAAGADADIADACIACADQABAAAAAAQAAAAABABQAAAAAAABQAAAAAAABQABADADABIAKADIAFAAQACAAABAEQAAABAAAAQAAAAABABQAAAAABAAQAAAAABAAIAEAAIAGAFIAIACQADABADAEQAFAEABAIQAAAEgEALQgFAKgDABQgFAAgBgFgEgnIgj/IAAgEQAGgJADgIQADgGAHgHIAAgBIAIAAIACABIACABQABAAAAAKQAAAIgBACIgGANgEgiMgkkIAAgQIADgQIAAgFIABgBIAAgBIADgBQABAAAAAAQABAAAAgBQAAAAAAgBQAAAAAAgBIAAgGIADAAQADAHALAEQAIADAAAGQAAAEgEAFIgDACQgFAAgBAEQAAABAAAAQAAABAAAAQgBABAAAAQAAAAgBAAQgDACAAADIgHAGgEgbngnHIgFgKIgFgEQgEgCgBgCIgBgIIgGgFIgFgGQgEgDAAgDQAAgDACgCIABAAIAEgDQAAgBABAAQAAAAAAgBQAAAAAAAAQABAAAAAAQADgDAEgBIAKACQAGADgCADIABABIADABIAAADIADACQABAAABAAQAAAAABAAQAAABAAAAQABAAAAABIAAAogEghHgnVQgEgFgBgHIgCgJIgWAAQgJgBgCgEIAAgKQAAgIAHgFQAFgFABgHQgGgbAAgJQAAgGAGgCQADAAAEAAIAGgBIAOgDQAHgBAUgFQADAAAGAEQAEAEAAAEQgCAKADADIAIAAQAIAAACgCQADgCAFgBIAJgDQACgIACgCQACgDAAgDQAAAAAAAAQAAgBAAAAQAAAAABAAQAAAAABAAIAEgGIAGgBIAEgBQABgBAFAAQAQAAAAANQAAAHgRAKIgJAIQgDADAAAHQAAAEADAKQABAHgIADQgGADgBABIAAAJQAAAIAEAGQADAFAAAKQAAAPgJgBQgHABgCgEQgBgJgCAAIgCgEIgEAAIgCAAIgDgDQgBAAAAgBQgBAAAAAAQAAgBAAAAQgBgBAAAAQgBgQgDgHQgCgEgEgBIgKAAQgQAAAAANQAAAIAIAGQAKAGADAFIAAAOQgDACgLAAQgOAAgJgIgEgdEgp0QgYAAgGgDQgHgGAAgGQgGgIAAgEIABgHIAHgDIACgBIAMgHIAEgBQAOgHAGAAQAQgBAHgCIAJgGQACgBAGgBQAIAAAAABQACABAFAGIABAHQACAEAEABIAJgBQAGgCAAADQACAGAEAAIACABQABAAAAAAQAAABABAAQAAAAAAABQAAAAAAAAIAAALQgEAAgHADIgLACIgNADQgFAAgCABQgEACAAAEIgHAIQgKgBgDACgEgejgsNQgDgEgLgGQgSgLgDgDQAAgBAAgPIAAgFIAAgEIAHgGIADgBQAJgGAGAAQAHAAAMAHIAHAEIADAEIAEgBQABAAAAAAQAAAAAAAAQABAAAAAAQAAABAAAAQAAAAAAABQAAAAABABQAAAAABABQABAAAAAAIAIACIAJAFIAHAHQADADAAAGQAAAKgOALQgOALgPAAQgGAAgGgLgEgSugtiIgMgNIAAgDQAEABAGgBIADAAQAIgDALgFIAGgHQADgDACAAIAkAAQAGAIAAAFQAAAPgFADIgQAGQgNAAgGABIgQAEQgKAAgHgIgEgkEgttQgLgBgGgGQgCgHgCgCIgDgEIgDgFQgFgGgCgBIgMAAQgHgCgBgFIAAgKQAAgTADgCIAJgHIACgDQACgFAFgFIALgKQAEgGAJgCQAJgDAJAAQAKAAAGADIAQAGQAGAEAAAMIgCAUQAAAegFALQgBABgHACQgIACgBACQgFAEAAAOg");
	this.shape_9.setTransform(465.5,360);

	this.timeline.addTween(cjs.Tween.get(this.shape_9).wait(1));

	// sea
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#CCF4FF").s().p("EAo3A4QQAAgJgBgEIgGgLQgEgJgCgPIgBgaQABgTgCgIQgDgUgOgiQgPgpgEgOQgJgfgUgTQgZgUgPgNQgoglgRgJIghgQQgKgGgNgMIgQgTIgRgTIgngyQgJgIgGgSQgHgSgGgJIgfgrQgNgXgEgfIgSg8QgYgjgFgJQgDgHgMgMIgGgIIgEgGIAAgHQAAgDgDgCIgDgGIgBgOQgBgDgGgLQgLgPgFgEQgFgHgHgRIgGgNQgDgJgGgFQgEgEgBgEQgCgGgCgCQgIgIgBgEIgLgOIgEgGIgEgFQgLgMAAgNIAEgjIAAgKIAEgRQADgNAAgMQAAgNgKgSQgJgPgLgKIgoglQgHgGgHgOIgSgeQgIgLgHgPQgIgSAAgLQAAgPAIgJIATgPIAMgIQAGgEAAgEQgBgMABgGIAFgRQADgJADgTQAEgWADgJIABgOIAGgMIACgFQABgCACgCIAAAAIADgEIACgCIAGgBIABgBQAIAAABAIIgBASIAAAaIAAAWQABAJAGALIAJAMIAHAJQACAIACAPIADAaQACAHAMAKQAFAEABANIABAWIAAAYQAAAEANALQAGAFAFALIAHAWIAHAUIAEAJIAKAAQAJABADALQADASADAEIATAWIAAADIAEAEIACAEQAAACADACQAIAMAEAEQAEAEARAHQADABAPALIATAHQADACAPAOIAHAHIADAFIACACQADADABADIAAA3QgBAKAIAHQAFAOAAAfIACAqIgCAMQgDASAAAgIAAAnQAAAGAKAGIAQAMQAOAOA6AkIAVANQADADADAGIAEAHIALASIAMANQACAEACABIAOAQIAMARQAEAEAFANQAGANADADQAHAJAKAIIAOAMQAHAGACAFIAHAQIAFAIQAEAFAGAAQAEAAANAEIAJACQAFAAABABIAPAPIAeAZQASAPAFAHIAPAJIAMALIAQAIQAHAFAHAAQAIAAAFgIIADgNQACgIADgDQAEgEADgEQAFgHAGgDIAHgEQAHgKAKgIIAWgXQADgHgBgVIABgIIAAgHQAHgCABgFQACgIgBgWQAAgUgEgXQgHgXABgNIgBgIQAAgFACgEIAGgFQAAgEADgEIAKgRQAEgMADgDQAdgmAGgNQAEgMABg0IADgsIAAgTQAFgKAFgFQADgEAEgHIAFgLQgCgNADgRIAHgYIADgHIAAgXQAAgUACgHQAAgIADgRQAEgTAAgIIAOg1QgEgaAWgdIAKgYQADgUADgFIAGgLQAHgIAFgCQAJgIALAAIALAAIAFAMQADALAAALQAAAIgCALIgGAOQgLAcABALQABAUgDARIgKAhQgGAaAAAQQAAAMgDAWIgUAaQgGANAAAGQgBADAAAOQAAAQACAFQADAHAAAXIAAAcQABAAAAAAQAAAAABAAQAAAAABABQAAAAABABQACACAAAFIABACIgCAMIgFAaIgJBaQAAAHgEANIgHAbQgDATgDAIIgJAYQgDAJgGAKIgHAPIgPAmQgEAEgEALQgEAKAAADQAAAUATAAQAKABACgFIAMgRQAEgEALgEQAEgBAIAAQAJAAAJAJQAIAJAMAAQAOAAASgKQATgKAFAAQANAAAYAUIAcAYIAWAFQAPADAFAEQAJALASANIAIADQAFAAADAHIADAIIADAKIATAnQACACAEAEIACAFQACAHAEAGIAHAOIAEAPQACAHAFAKIAQAgQAAADAKAMQABAEAAAGQgBAGAEADQACACACAGIAAADQACgDABAHIABAGIAPAUQAJAMAUASIAVAYQAGAHAMAVIAMAMQAHAJACAGIADAPQABAJAFAJgEgznAgnQgZgIgXgEQgmAAgHgEQgcgSgHgGIgIAAMAAAhYOIFoAAIAAAOQgBAJgFAGIgFAEQgCACgBAFIAAASQAAARAFALIAIAUQgBANgKADQgPABgIAFQgHADgDAHQgDAHgBANIABAXQAAANgGAGIgPANQgDAFAAALQAAAMASAcIAJAPIABACIACAHIAAAJQABANgFAEQgHAFgEALQgKAUACASIAABDQAAAGgEAJQAAAJAHAAQAGAAACgBIAFgFIAGgFIAHgEQAJAAAAAOQAAAEgGAIQgIAIgBADQgFAKACAVQAAAIgCAGIgGALQgCAFgCALQgEAIgGACQgJgdAAgLQAAgEAEAAIAAgEIgOAAIgGAJQgDAEgBAJIgEAEQgDADgBADIADBJQgDAsAQAAQAFAAABgBIAEgGQADgEAFAAQAGAAADADIACAPIACALIgMABIAAARQAGAIAAATQAAAHgCAIQgEAIAAAIIgDAAQgGAAgDgIIgIgOQgCgDgEgEIgGgGQgIgCgDgDIgRAAQgCAEAAAHQAAAFACACQAAADADAFIAZAkIAPAYQAKAPALAHIAFAEQADAAADADIATAOQAJAGgBgBQABgBAFACQAKAEAKAOQAGAIAGAUQACAFAFAGQAIAIAHACQAWAEAJADQALAEAOAMIATARQAQANACASIACAbQADALAQAEQAEAAAIAHQADADAAAJQAAADgDAMIAAAVQAAALgCADQgCADgFACIAAAIQAAAOAMAIQAJAGAJAAQAPABAHADQANAGAAAKIAAAFIgGAHIAAAkIAYAAQAHAAAHAEQAGAEAGABQAAAEgDAFQgDAEAAAGQAAAHADACQAFABAFAKQAJAPACANQADASACAEIAGAUQAAADAEADQAGAEALABQAKAAAOgBQAMgBAHAEQAFAFAJANQAAAAAAAAQAAABAAAAQAAAAABAAQAAAAABAAIADAGIAEAIQAAAAABAAQAAABAAAAQABABAAAAQAAABAAAAQAAABAAABQAAAAAAABQABAAAAAAQAAABAAAAQADACABAHQAIAKADAKIAFAQIAKAQQAFAKAHAFQADACAJAOQAJALAEAAQAFAAADgCIAGgHQAEgEAGgEIAJgEQADgEAAgKIgBgQQAEABAMAGQAFADAKAIQAFAFAogBIAWAAIAIgEQACgBAGAAIAJAAQAEACACAFQAGAOAAADQAAAEgHAMIgLAOQgOAUgEAAQgEAAgNgIQgGgEgBgGQgBgCgIAAQgJABgGAFQgFADgGAAIgJgBQgDgGgEAAQgMgDgIgBQgPAAgCAIIgBAQIAAAIIAAAGIgBAIIAAAGIgBAJIgCAHQAAAQACAEQACAHAKAAIABAAQAGAAADgEQADgDAGAAQAAAAAAAAQABAAAAAAQABAAAAABQABAAAAABQADACACADIADAKQABADADAPQACAGAKABQALABAEAGQAJATAAAPQgBAJABAGQAAAFACAFQABAGAGABQACAAASgKQAIAAAAARQAAAJgDALQAAAKAEATIAFAMIAGALQACAEAAAIIAAAeIAFAJQAFABAJgHQAJgHAFABQAHgBADAGQAIAEAEAAQAMAAABgPQADgTADgFQANgPAYAAQAMgBAEAEQADAEABALQgBAEgNAHQgEADAAALIABAHIAAABQACADAGAAQAEAAAIgGIALgJQAIgGABgBIANAAIAYAEQALAAANgEQAMgEALACQAFABAFgCQAFgDAFgFQANgIAFgBQAIgEApAAIANABQAIAAADgBQAIgFAMAAQANAAASALIALAGIAJAEQAGAAAIgGIADgEQAAAAAAAAQABAAAAAAQABAAABAAQAAAAABAAIAIAAQAPAAAJAEIAFABQADAAAEACQADACAIgBIANgBQADgCAAgCIAEgHIAHgGQABgBAGAAQAOAAAFABIAEACQAAABAAAAQABAAAAABQABAAAAAAQABAAAAAAIABAKQAAAAAAABQAAABAAAAQAAAAAAAAQgBABAAgBQAAAAgBAAQAAAAAAAAQgBABAAAAQAAABAAAAIAAAIQAAAHADAIQAGAJAHAAQAHAAABgOQAAgFAEgGQABgFADgFQAFgHAFAAQAGgBAHAHIACAEIAFAAQACAHABAOIAVACQAMAAACAJQABACgBAIQgCAGAAAEQABAEAFAAIAOADQADABAKgBQAFAAAEADQAHAKAGAAIAVgEQAMAAAGAGQAIAFAIAAQAEAAAJgDIAGACIANACQAGAAAEAHQAEAPAAAEIgBAJQgDAGgDAAQAAgBAAABQAAAAgBAAQAAAAAAABQAAABAAABIAAACQgBAAAAAAQgBAAgBAAQAAAAAAAAQgBABAAAAIgCAFIgIAHQgDADgCAAIgMACQgGAAgBgCQgEgCgEgBIgSgCQgSABgIAGQgLAKAAAJQABAIAEACQADADAHACQAEADAEAFIAGAIIAAASIgiAAQgEgFgIgCIgKgCQgGgMgKgDQgGgCgFgIIgFgLQgEgGgNgJIgUgNQgQgIgEgDQgHgBAAgDQAAAAAAgBQAAAAgBAAQAAgBgBAAQAAAAgBAAQAAgBgBAAQAAAAAAgBQAAAAAAAAQAAgBAAAAIgHgCQAAgBAAAAQAAgBAAAAQgBgBAAAAQAAAAAAAAQgFgDgKAAIgRABIgbAAQgEgBgDgFQgDgJgEgDQgJgJgTADIgPgCIgOgEQAAAAgBgBQAAgBgBAAQAAgBgBAAQAAAAgBAAIgEgCQgFgCgFgFIgQgSIgQgKIgIgGIgZgBIgRAAQgFAAgEACIgEACQgEAAgJgEIgIgDQgHgEgJAAQgEAAgNAHIgUAIQgDAEgDABQgFAAgCAEQgFAEgGAMIgMAQIgHAFIgLABIgpABQgOAAgHgEQgMgJgDgFQgHACgHATIgDAFIgBAFIgBAFIgCAOIgIAQIgJAOQgLAOgBAIQgEALgOAKIgVAKQgdANAAAdQAAAIABAEQABAEAHAFIABABIAIAHIAJACQAEABAKgBQAJABADAKQADAMAEAKQAFAMANAFQAMAEACAGQACADAHAHIAKALQADAKALABQAMACAMAKQAFADAJAPQABAAAAAAQABABABAAQAAAAABAAQAAABABAAIAMAMQAEAEALARQABADALALQAFAMAGAGQAIAKAEANQABAHAAAQIAAAYQgCADgJABIgDAEQgEABgDACIAAABIgBADIgBADIgBAHQgEANABAIQgCAQAAAiQAAAQAEAKQADAIANAUQADAHAAAYQgCAVAIAIIADAFQACABAGABIAPAEIAMAEQAJAEABADQAFAIAGAPQAGANARABQALAAADgIIACgQQAAgNgDgFQgCgFAAgJIAAgOQAAgEAIgNQAGgIAAgVQABAAACgMQABgKAGgDQAGgFAUAAQAvAAABAYQgBANgDAEIgFAEIAAAJQgBAJACAEQATAAAFADIAEAEIAAACIAEABIAEAKIALAQQAEAFAGARIAHAVQAEAFALAGQAEAEABAHIACARIAAA3IgEABIAAAEQABACgDAEIgBALQAAAMAFACQAMAGAEAHQAGAGAAAPQgBAEACAGQACAHAEAAIAHgHIAGgCIAAgGQAFgDgCgGIAAgLQABgFAEgEIAEgGQAGgFAAgNQAAgMgDgKIgEgHQgCgDAAgHQgBgDAEgOQABgFACgEIADgDQADgNAJgSQAEgGANgTQABgCAIgEQALgEAIAAIAOACIAPAEQAPAHAGAJIARAYQAKAMAIAIQACABAIAAQAFACADAGQABABAAAGQABAEACAAQAIgCgEAKIADAcIABABQAFADAFgBIAIgCQAOAAALAIQAAAHADAKIAGATQAFAIAGAAQALAAAGgNQAHgLAAgMQAAgIgFgDIgGgIQgFgBgBgDQgCgCAAgKQAAgIgEgDQgGgFgGgBIgHgBIgCgEIgJgLQgFgGAAgEQAAgEADgBIAJgKIAEgGQABgDAAgFQAAgGgCgFQgDgFAAgDQANgTgBgNIAAgKIgJgMQgEgHgFgSQgEgEgCgEQgDgJAAgEQAAgBgBAAQAAAAAAgBQgBAAAAgBQAAgBAAgBQgCgFABgOQAAgQgFgFIgEgLQgCgFgFgCQgVgKgDgFQgGgFABgPQgDgEAAgEIAAgFIgCgLQABgPgEgOQgCgGgSgiQgGgIgOgjIgKgZIgEgNIgCgMIAAgJIAQAAIALAEIANAFIAeAAQACAAAKAHQACACADAAQADABAAAHIAAAPIAEABIAAADIAHADQAEAAAHgEQAFAAAKAHIAGADQABABAAAIQAAAEgEAIQgEAGABAFQAAAKAIADIANAHIAKADIAHAAQAIgBAIAIIAKAAIABgVIgBgLQAAgHAEgCQANgGAcAGQAOAAAAgEQAAgBAGgCIAFgFIAMgDIAJAAQAEAAADACIAHAAIAAgVIgHgKQgDgEgGgBQgKgBgDgHIAAgIIAHgVIAEgUIAAAAQgBgIgGgHIgGgDQgJgEgIgBIgHAAQgJAAgFACIgEACIgGAEIgBAFQAAAFAKAJQAKAKAAAGQgBAFgDAEQgDAEgEAAQgEAAgDgDIgGgEQgHgGgCgDIgEgNQgEgIgGgBQgTgCgHgSQgFgQAAgPQAAgPgEgSQgCgIgHgGQgHgFgGgBQgWgIgHgIQgHgHAAgRQAAgGACgDQABgDAFABQAOABAFgCQAGgEAKgBIARgBQALgBADgDIAKgIQAGgHAIgCIAQgBIAdADQAHABAGgEIABAAQADgFADgIIACgFQABgEADAAIAbgCQAEABAFgEIAYgEQABAFABANQADALAGAEQAEACAOAKQAEADACADIADAIQAAADALANIACAIQACADADABQAFACAAABQABABAAAEIABAFIABAEIABACIABABIABADIADAHIAAACQAAABABAAQAAABAAAAQABABAAAAQABAAAAAAQABAAABAAQAAAAABAAQAAAAAAABQAAAAAAABIAAAFQAJAAAHgFIAIgFQAHgBAEAMQAEAGACAHIAOAYIAIAJQADADANABQATASAHAAQAHABgBgEQAAgBAAAAQAAAAAAgBQAAAAABAAQAAAAABAAIAEAAIABgGIAEgWIgDgYQgDgTgBgDIgFgLIgDgKQgDgBAAgCIgBgGQgBAAgBgBQAAAAAAgBQgBAAAAgBQAAAAAAAAQgBgBgBAAQAAgBgBAAQAAgBAAAAQAAgBAAAAIgCgxIAAgSIABgDQAAgBgBAAQAAgBAAAAQAAgBgBAAQAAAAgBAAQgCAAABgFIABgHIgDgGQgDgCABgEQgBgIAKgSIAJgbQAAgFgGgSIgLgUQgIgNgEgDQgHgGgHAAIgKgBIgLAAIgLAFQgDAAgFgFQgEgEgBgDIgLgEQgCgCgJAAIgRABQgGAAgEgCQgEgEgEgIIgIgLIgJgFQgCgBgDgFIgBgBIgDgEQgIgRgDgDQgCgBgCgEIgCgFIgQgBIgOAAIgRgDIgSgEIgIgEIgDgHIgEgDQgHgIAAgLQAAgFACgCIAFgGIAGgLQAAgCgDgGQgCgFgCgCQgKgBgHgFIgQgNIgLgDQgEgCgIAAIgJAAQgFAAgDAGIAAAOQAAAAAAAAQAAAAgBABQAAAAgBAAQgBAAAAAAQgBADgFAAQgSAAgGgVQgFgZgOgBQgDAAgEAEQgDADgDAAQgEAAgGgHIgIgHQgLgGgOgDQgSgCgHgDIgKgJIgIgIQgggQgOAAIgdgCQgRgDAAgJQAAgFADgHQAEgHAEAAQAEAAAGAEIARAAQATAAAGgCIAAABQAFgBAIgCIAAAKIAUAAIAMgEIAKgIQADgEAIgCQAGgCAEgEQADgHAEgBIAOgEQADgDADgHQAEgIABgHQgBgHgCgBQgCgCgFAAQAAgJgBgOIgCgJIgBgBIgBgLQgIgBAAAEIgLAAQAFgMgIgNQgHgLgGAAQgDACgGACIAAgfQAEgNAAgEQAEgMgBgDQABgPAJAAQAFgBAOABIAEgWQABgLAKAAQAKAAAGAFQAGAEAHAKIAEAGQAAABABAAQAAABAAAAQAAABAAAAQABABAAAAIAFAAIAFADQAGAEAIAAQAHABALAGQAGAFgCAOQAAAJAEAKQAGAMAAALQAAAGgDAEQgFAEgDAAIgGACQgSAOgCAAIgBgCQABgXgQAAQgLAAAAAWQAAAIABAIQAGASATAAIAEAAQAKgCANgKQAJgGAJgIQAEgHAHgBQANgDADgDQAHgFABgHIACgUQgBgMgDgFIgJgOIgJgOQgHgNABgGQACgKgHgJIgLgNIgGgEQAAAAgBgBQAAAAAAgBQAAAAAAgBQgBgBAAgBQABAAAAAAQAAgBgBAAQAAgBgBAAQgBAAgBAAQgDgBgCgHQgBgLgBgCQgDgEgFgDIgJgEIgFgDQgDgCgDgGQgKgdgFgFQgEgGgKgFIgQgHIgKgNIgFgHIgFgJQgFgWgGgLQgMgKgBgDQgCgFABgOIgGgRIgHgPQgEgEgJgFQgIgEgIgIQgDgFAAgNQAAgPgEgFQgCgHgCABQgFAAAAgCQAAgFgBgBQgFgBAAgCIgIgGIgZgZQgIgHgBgCIAAgFQgEgHAAgLIAEg6IAAgBQABgFAGgEQAFgDAAgJIgCgPIAEgLIAEgJIAHgYIAAgLQgGAEgNgLQgGgFAAgSQAAgLACgFQADgEABgDQAAAAAAAAQAAAAAAgBQABAAABAAQAAAAABAAIABgDIAGgDIALgCQAPAAAKgDIAQgJIAOgIIAEgHQAEABAFgGIAFgJQAIgPADgBQAMgKAFAAQAPAAAGAaQAAAWgIAOQgIAPgIADQgEACgHAAIgFgCIAAALQANANAIAFQADADAIADQADAFAEACQAAAdATAJQADAAAFAIQAFAGAHAEIANAGIAHgBQAFAAACABQAMAGAYAUIANAHQAJAGADAEIAOAWQAGASABAlIAIAWIAFAaQADAAAFAFQAFAFAFAAIAWgCQAMAAAPAEIAUAHIAPADIAKAIQACACAYAAIATAAQAJgBABgGIAAgDQAAgGgHgCQgFgCgEgBQgOgEgGAAIACgOQAAgHgLgDIgHgDQgDABgDAAQgHAAgLgHIgNgJQgOgKgGgDQgCAAgFgFQgEgEgBgEQgEgMgCgEQgLgOAAgDQgCgMgDgHIgKgNIAEgGIAGgDQAFgEAIAAIAcAAQAcAAADABQAEACAUANQACACAEAHIAFAGQAIAKABAEQAIARAFAHQALAPAMAJQAFACABACIACAIIABARQACAGAIAIIAFAEIADADIAOANQAFAFAFAAQAHAAADgDIAJgIIAJgHIAAgKQAAgKgKgHQgDgCgCgDQgDgGABgJIgBgVQgCgIgJgIQgEgIgEgCIgEgBIgWgTQgFgFgNgGQgMgFgHABQABgEgCgGIgHgLIgHgJIgCgNQAAgCADgIQAFgCAAgFQACAAACgDQACgEAIAAIAngCQANAAAFADQADACAJALQAGAJAHABQACAAAMAFQAMAAAZADQAFAAATATIAOAYIgBADQAAABAAAAQAAABABAAQAAAAABAAQABAAACAAQAAAAAAAAQAAAAABAAQAAABAAAAQAAAAAAABIABACIABACIARABQAEAHAGASQAIAMADACQADACAKAAIALAAQACgCAAgHIAHgCQAEgCAAgGIAAgFIgEgDQgCgEgCAAIgCABIgMgHQgHgFAAgEIgCgNQgBgEgHgHQgDgDgBgJQgFgOgMgIIgPgDIgJgPQgFgGgQgHQgTgEgHgDQgGgEgFgFQgHgIAAgBIAHgIIAAgLQAAgOgEgEQgDgEgJAAQgFAAgEAGQgGAHAAACQgBAPgCAGIgLAAQgJgHgEgBIgCgBQgDAAgDgDQgBgFgCgBQAAgGgCgBIgFgEIgIgGQgBgBgBgEQAAgHAHgHQAIgHAAgEIAAgVQgMgBgHgJQgLgMgFgCQgTgKAAgbQgBgQAEgFQAAgCAGgDQAGgGADAAIAZgKQACgBAQAAQALAAAIAEIAQAJQAFAFAOAEQAEABATABQAbgBANgHQAGgFADgDIAHgNQADgDAIgCQADgBAIAAIAJgFQAEgDABgJQAFgRAFgIQAEgEARgOQAIgIAMgDIAqgQQALAAgBAfQAAAFgBAJQABAIAKABIAZACIAuAAQAAgDAKABIAQAAIAGgEQADgFADgCQAUgMANgGIATgLIAIgDIAGgHIAGgEQABgBAAgNIgCgiQAFgEADgBIACgEIADgDIAEgEIAEAAQAJAAAEAPQADAMgBAPQgBAQABAGQABANAKAHQAPAIAsABIBAAbQAOAFAQAAQAQABALACIAJADQAMABAOAEQAOAEAVgCQAVgBAEABIAFADQABAAAAAAQABAAAAAAQAAABAAAAQABABAAABIAGABIAPAHQABABABAAQABABAAAAQABAAAAAAQAAABAAAAIACAFQAAAHADAEIALAGQAcARgBABQAAADgFANIgCALIABAMIACAEIABADIABACQAFAJAHADIAHAFQACACAEAAIALgBQAQABAlgBIAxAAQAMABAIgDQAIgEAHgIQAFgFAOgBIAZgBQALgDALAAQAHgBAJgEQAEABAFAHQAGAHAAAGQgBAIgGAGQgIAGgOAGIgeAIQgJABgFADIgRAHIgQANIgIAIIgEADQgKAGgRAHIgcANQAAAAAAABQAAABgBAAQAAABgBAAQgBAAgBAAIgDAGQgDABgDAAIgJAJIgMAJQgBADAAANIACAiIAGAbQAAAGgDABQgFAFgEAEQgEAGgHAPIAAAGIgBAQQABAIgDADIgFAGIAAAEIABAHIAHAAIAVgRQANgMABgDIAYgwQACgHAMACQAEgBAGgDIAMgHQABgBADgGQACgFAEAFQAAAAABgIIANgMIAQgPIARgVQAKgNALgIQAFgDANgQQAMgMAHgGIAUgRIALgKIABAAIAFgFQACgDAKgDIANgFQAEgEAEAAIAOAAQAKAAAGgMQAFgPAIgDQAGgFARgCIAZgHQAFgBAJAAQAHAAADgCIAEgEIAFgBIAGgKIAJgTIADgIIAEgGQADAAADgDIABgDQACgCAEAAQADgDABgBIAHgHIAKgGQAFgEAEgIIAPgdQAHgZADgEIAJgSQAEgFAFgDIALgHQAHgDAEgFQABgCAFAAIAWAAIAagBQAPAAATAIQAUAGAQABQAMgBAFgDQADgBALgKQAOgNANgFIANgGQAHgDALABQANABAXgCQAfgBAdAIQALACANAHIAcAFQAIAAAKgDIAIgBQABAAAFgHIAEgOQADgLALAAQAEAHADAmQACALAPgCIA1AAQAGAAAGgCIALgHIAWgGQANgHAOgFIABAAQAAAAAAgBQABAAAAAAQAAAAABAAQAAgBABAAQABAAAAAAQAAAAABAAQAAAAAAAAQAAgBAAAAIAEAAIABgDQAEgFAEgKQADgQAEgGIACgLIABgNQAAgDABgDIADgDIACgGIACgBIABgDQABgBAAgBQAAAAAAgBQABAAAAgBQAAAAgBgBIABgBIAAgHQAAgKgDgBQgCgCgQgDQgZgDgKgEIgkgOQgIgCgHgGIgJgOQgGgEgKgEIgHgCIgHABQgDgBAAgEQABgDgIABQgIACgBgCIgHgDQgEgEgEgCQgRgLgTgHQgUgIgYgHIgggLQgHgDgEgHQgDgEgDgEQgGgBgBgDIgLgPQgLgJgEgFIgXgdQgFgGgKgXQgLgWgHgIQADgFgFgBQgBAAAAAAQgBgBAAAAQgBAAAAAAQAAgBAAAAIgBgDIgBgCIgDgIIgHgEQgJgPACgSIAAgGIbxAAIAAAOIgJAHIgEABIgDADIgEADIgDADQgEAKgDABIgUALQgbANgLAJIgTAPIgSAPQgEAHgQAFIgXAGQgJADgOAIIgcAPIgbAPQgDABgNANQgXAQgTAMQgEACgEADIgJAJIgVATQgHAFgRAHQgRAFgHAAQgeAAgLAaQgGAPAAAiQAAAOgFAHQgEADgFABIgNACQgUAFgUAKQgEADgWAFQgDAAgEADQgEADgFABIgKAAIgMABIgHADIgJADIgDACQgHADgSAAQgNAAgNgDQgEgCgQgNQgFgEg5AAIgdgCQgOACgWgMQgLgGgQgNQgGgFgVAAQgaAAgHACQgQABgJALQgGAGggAJQgUADgWAAIgigBQgHAAgPgHIgOgEQgQgFgcgCQgegGgPAAQgUABgogEIgrgEQgaAAgGgCQgFgBgJgEQgDgCgMAAQgOAAgDACQgGABgIALQgIAJgBACQgIAKACAKQADAOgHAYQgGAZgBAKQAAAKABACQABABAHADQAEACADAFIAHAIQAHAJAOAKIARALQACADABAUQABANAPgBQAogDAMAIIAPALQAKAKANAAIB3AAIAPABQAGAAAFAEQAOAHADAHQgGADgJgBQgIAAgFABQgYAFgKAAIgfAAQgEAAgHAEQgGADgJAAQgGAAgNgEQgNgEgIgBQgKAAgMAGIgQAFQgNABgKAFQgKAFgFACIgsAFQgIABgNAGQgMAGgIAAQgHAAgNgEQgMgDgIAAQgKgBgLADIgWALQgHACgCACIgHAGQgCACgDAGIAAANQgBANADABIAPALIAOAQQALAMACAAQADAAADgEIAMAAQAQAAAGAEQAKAGAHAQIgBAAQgHgBgFAGQgGAIgCADIgJADIgOACQgLAAgDgDQgCgDgJABIgMABQgKAEgEAAQgMAAgFgEIgCAAIgHgBQgEgBgFgEIgEAAIgIAAIgDAAIgFACIgEACQgLADgEACIgKAGQgDACgKgBQgLAAgfgFQgggGgPABIhbgEQghAAgNAJIgLAKIgHAEQgDACgFAAIgKAAIgJgLQgFgFgHgDQgCgBgBgIQAAgGABgBIAHgEIAOgIIAOgHQAKgHgBgKQABgHgMgEIgPgJQgGgDgQAAIgZAAIgdAAQgMgBgDACQgEACAAAKQAAAaAUAMQACABAFABQAGACAEAHIACAEQACAIAAAOIAAABQADAHgNAGQgXATgKAAQgGAAgLgIQgKgHgFAAQgJADgGAAQgLAAgFABQgSAEgRAAQgNAAgCgCQgBAAgNgQQgMgMgNgLIgXgLQgFgDgRAAQgSAAgGgCQgHgCgIAAIgLADQgLACgGAEQgRAHgOAAQgKgCgLADQgNAFgIABIgYAEIgDAAIgEABQgKADgFAFQgDACgKANIgVAZQgTAVgdAPIgBAAQgRAJgTAkQgGAKgEAUQgEAOgFACIgOAFQgEABgbAOIgCACQgIADgGANQgOAXgIASQgEAGgBAIIgBADIAAAEQAAAGACAFIAFAKQACAHAAATQAAAagHAgQgEAPgIAPQgDAIAAAOQAAAUAPAFQAGACAeAAQAbAAAIgBQAHgDAWgNIALgFQAFgDAKgDQAOgDAYAAQAPAAATgEIAmgJIAmgKQASgEAJAAQALAAADABQABACAAAGQAAAIgQAPIgWASQgDADgBAHQAAALgBAFQgDAHgCABIgIAKQgFAAgBAGQABAGgCgBQgEgCAAAJIgCAGQgBAEgFAHQgDADgDACIgPACQgDAAgEACIgCADIgNAGIgFACIgBAFQAAAGAGACIAJADQAKADAEAEIAIAFQACADABAFIgBAJQAAAGAEAEQABAEALAIIADACIAGAAIAEgBQADgBACACQAPAJAAAWQAAAcgCAKQgCAJgEAFQgFADAAAHQAAAOAMACQAGACAHgBQAGABAHAHQAGAFAIABQAJAAABgCIAJgKQAEgFADgBIAHAAQAGAAACAEIAAAKIgCAPIgCAEQAAABAAAAQAAABgBAAQAAABgBAAQgBABAAAAIgCAIQgCADgEAAQAAABAAABQAAAAAAABQgBAAAAAAQAAAAAAAAIgCADQgBABAAABQgBAAAAABQgBAAAAAAQAAAAgBAAIgCgJQgCgDgHgCIgYAAIAAARQABAMgGADIgHADQgFACgDADQgPAMgEAAIgSAAQgJAJgFAAIgFATQgCAFAAAKQAAAWAQACIApgDIABAJQAAAEgDADQgEAEAAAFQAAAIAFADQAHAEABAFQABAGgBANQAAAGAJgBQADABAYgHQAFAAAEAEQAEAIAEACQAEAEAJADIAVAEQALgBAFAJIAAAJQgjAAgMAGQgPAHgRAAIg5gCQgJgDgEAAQgIAAgIASIgGAKQgCAEgDAAQgGAAgIgGQgFgHgBgDQgNgMAAgGQABgFAEgEQAEgGAAgHQAAgIgFgIIgJgOQgBgMgDgFIgHgJIgFgDIgEgIIgHgJQgDgIgEgFIgMgLQgDgDgIAAQgZAAgFAbQgEANACAfQAAAJAEASQAAAEADAHQAAABABABQAAAAAAABQAAAAAAAAQABAAAAAAIAFAAQAHABAFgJQAFgIALgBQANAAAAAOQAAAKgGAIIgMALQgMAHgCAEQgEAFAAAFQgNgCgGgFQgEgDgJAAQgIAAgCAEQgBAEgBARQgEABgLAAQgEAHABAGIAAAGIAMAGIAKAFIAHAAQABAAAHAFIAIAGQgBAEAEADIAJAAQAQgCALANIAGAFIgCAJQAAAIAEgCQAFgEgDAMQAAADAHAEQAPAFAIAAIAMgDIAJgFQAIgGAGgJQAGgKALgFQAGgDAOgEIAEAJQgBADgDAEQgEAEAAAFQAAAHABACQACACAGAAQAIAAADgDQADgGABAAQAAgBAFAAQALAAABAJIABAZQAAAIAGAIQAGAHAJAAQALAAAGgKQAHgKACAAQAEAAAGAHIAKAKQADADADAGQABAGAEADQALAIATAAIAeAAQAJAAAAAAQAAABAAABQAAAAAAABQABAAAAABQABAAAAAAIAGAAQgCAEADAEQADAGAAADIAAAmQAAAmgBAJQgDAYgPAEQgWAGgRAKQgFACgEADIgHAIIgJAGIAAAFQAAAKAZAFQAPABAAASQAAADgEALQAAAEAFAGIAGAFQAHAGAHAAIgDAdIAAAPIADAOQgBAGADAGQADAFAFAFQALAJAQAAQAGgBACgBIAKgHIAGgFQACgBAGAAQALAAANARIAGAIQAGAGAIABQAUgCAJAGIALALIAHAMIAAAGQgIAAgHAIQgEAEABAFIAAALQgCAKgJADIgSADQgPAAgIgJIgJgGQgBgBgIAAQgGAAgBACIgGAJQgDADgDAAIgKAAQgNADgCAGQgCADAAANQAAANACADIACADIAAACQADAGADAAIAAADQABAEAEACIAHADIAFAFIAFABQAFAAAHgHQAHgIAGAAQAIABAGACIAOAIIAFADQAFACADAAIAOgBQAJgDAaAIIAxAAQAEAAAOgFIAOgHIAhAAQAEAAAIADIAPgDQAOgFAGABIAmACQAIAAAlgGQAJAAACABQABACAAAFIgFAMQgFAFgFAAIgMAEIgjAFQgVAGgEAEQgNAJgCAKIgCACQAAABgBAAQAAABAAAAQAAABAAAAQgBABAAABIAAAEQAAAGgDAGIgFAEIgCAEQgGADgFABIgagBQgVADgKAAIgMAEQgHACgGAAIgIAAQgFgBgDgFQgBgFgDgDQgEgDgBAAIgCAAIgLgBIgFADIgFAHQgFANgDAEIgLAOQgJAGgIAAQgEAAgNgEIgOgGQgEABgEADQgFAEgDAHIgGAFQgBADgBAFQABANAHAJQAEAHAIABIAHABQAHAAAFgEQADgBAFgHIAXgBIAiAEQALAAACgBQAEgCAEgGQABgFADgDQAFgEAFgBIAbgFQANgCALABQANABAMgFIABgBIAUgNQACgCAVgCIARAAQAAgEAFAAQAHAAAGAEQAGAGACAIQgmACgUACIgBAJQAAALAOAEQAHACAJAAIADACQgBAGgMADQgBAEgDAAIgBACQgCABgEAAQgGAAgCAEIgEAEQgCAAgCAGQgCAFgBACQAAAEAKAEIAIAEIAQACQAHAAAEgCIAJgJIAHgFIAIgKQADgIALgIQAMgLAHAAIAOAAQAKgBAEgEQACgDADgTIgBgbQAAgKAOABQAKAAAFADIASAAIADgOQADgGACgBQABAAAHAAQAIAAAFAHIADAEQAAABAAAAQABABAAAAQAAAAABAAQAAAAAAgBIAAACQgBABABAAQAAABAAAAQAAABABAAQABAAAAABQACgBgCAHQgBAGADAAQABAAAAABQABAAAAAAQABAAAAABQAAAAAAABIABADQAAABAAABQAAAAAAABQABAAAAAAQABAAABAAIANAAQABgLADgFIAHAAQALAgAFAEIAOAKQAHABAOgEQABAHAMAOQAJAOABAAQAHABADABIADADIAGACIARACQAMAAAGgFIADgGQABgCAAgFIgCgIQgCgGAAgFQAAgHACgBIAOgDQAGgFASAAQAQAAAHAIQAFAGABAQIAAAMQgBABAAAAQAAABAAAAQgBAAAAABQAAAAgBAAIgDADQgFAEgBAPQABAKAHAIQAJAGgBANQAAAbAOAYQAPAdAKALQAMAMAaAOIAKAFQADABABACIAEAEQAGAGAFADIALAGQAHAGAQACIAXADQATAGAWAPIAVARQACACARAAIAhgEIAWgJQAqgYAHgFIAMgHQAIgEAGgFQADgEAGACQgBgDAGgBQAFgBAKgBQAkgRAagBIABABQABADAlAAQALAAANgFQALgFAGgFQABgCADAAIAAgFIABgDIAGgCQAAgaAEAAQAEAAAAgEIgBgDIAFgPQAEgTAFgEIAUgXQADgHABgMIgEhUIAAgZIAQgSQALgPACgBQAGgEANAAQAJAAAMADIASAAQAEgBAHABIAKABIAOADIABAAIADAAIAPAAQATAAAGACQARADADACQACADAPAKQAOAHAogCQAOgBAJADQAJACATAMQAMAIAbAZIAIAGQADAAACACIANAGQANADAKAHIAYALIAbANQAIABAAAEQgBACAHAAIAKADIAbAGQARAEADAEIARAGIACAAQAAAAABABQAAAAABAAQAAAAABAAQAAABAAAAIAEAGQAFADAJAEQAIADABADQABACAIADIAGAFQADAFADAFQALASAbAhIAMAVQAKAQAGAIQAFAGASANQAPAMAGAHQAQATAGAEQAOAKAKAFIAVAIIAXAKIAjAQQADABARAAQAPAAACgBQAEgBAIgHQANgNATAAIAOACQAEAAACACQADACADABIALAEIADADIAFAAQAFAAAFgEQAGgIAKgEQAIgFAFgHQAEgFADgCQAJgDArAAIA2gFQAOgBAKgHQAIgFAQAAQAHAAAIADQAGACALAAQANAAACgCQABgDAFAAIAFgBQAGgEAPgRQAEgFAFgLIAJgSQAHgRAQAAQAIAAAYALQAVAKAJgBQAEAAAGgEIAKgGQAKgIAEgHQAGgJACgRQADgUAGgKQADgKAKgJQAHgJALgJIAIgIIAMgHIAOgMQAQgPAbggQAJgOAVgWQAGgIAPgHQATgIADgDQAIgFAHgCIAIgBIADgBIAOAAIAFABIADABQAIABAMAAIAIAAIAEAIIAKAJIAKALIAHACQAEACAEADIAHAFIAJAEIAOAGIAPAEIAOAIIAcARQAMALANAKQAEAEAOAAQAMAAAEACIAAgUQgLgPgHgGIgTgPIgIgDIgDgDQgEgCgDgCIgEgEQgIgGABgaIAAgTQACgEAKAAQAMgBAFANIAHAbIAAAOQAAAJADABIAaADQACAAAEAEIAGADIAFACQAFADAAACQACAGAAATIgCAPQABAIADAEQAEAFADABIAMABQAJAAAIgFIAMgLQAPgKACABIAQgEIATAAQADgIAEgDQACgEADgBIACgDQAAgBAAAAQAAgBABAAQAAAAAAAAQABAAAAAAQAFgCAAgJQAAgFgHgKQgIgJABgHQgBgJAFgEQADgDAKgDQAIgBAVADQAIAAAMgMQASgRAIgFIALgKQABAAAAgBQABgBAAAAQABgBAAAAQABAAAAAAIAFgBQAHgEASgBQAMAAAPAIIAVALQAHADAHAHQAIAHAAAKIAABFQAAAFAFANQABAGgEADIgLAJQgHAHgGAJQgFAHgEACIgXAQQgQAKgKAKQgIAFgBAEIgHAMQgDABgRAZIgCAEQgBAAAAAAQAAAAgBABQAAAAgBAAQAAAAgBAAQgDgBAAAHIgIAHQgDAHAAARIAAARQAAAEAHARQAGAPAOAPQAFAFAPAVQAFAIAAAWQAAANgKAYIgNAcIgCAgIgEARIgEADQgEACgBACQgGAPgGA0QgHATgGAGQgEAEgDAIQgEAGAAAJQAAAIABACQABACAGAHIADAEQAAABAFACIAIAGQAaAPAGAGQAKANAEAIIAIAUQAKAOABAIQACAFAAAOQAAAMgDAUIAAAAIgDADQgCADACAKIgDAQQgCANAFAbIAAAVIgMAVQgKATgBAVQAAAMABABIAKAQIAHALQACACABAFQABAGACAAQADAAACADQACAAAEAJIAJATIAHAQIABAOQgBAFgEASIgFAUQgDAFgVANQgIAGgTASIgLAQQgIAGgCADQgCAFgDADIgVAUQgPANgHAXQgCAGgDAbIgEAIQgCAEAAAFIgCAOIgFAWIgEAFQgCADgBAGQABAGgDAFQAAAAAAAAQAAABgBAAQAAAAgBAAQAAAAgBABQAAAAgBAAQAAAAgBABQAAAAAAABQAAABAAAAQgCAFgFAHQgGAJgGAKIgXAnQgOAWgFAXIgLA4QgFAWgJAOIgNAgIgBADIgDACIgDAHQgEAGgCAIIgQARIgNAMQgHAGgCAIQgEAMABADIAAAMQgBAGAEAUQAAAOgVAZQgEADgDAJQgCAJAAADIAAAUQABALgHAHQgCAEgMAJQgaATADAZIAAALQgCAHgFAAIgCADIgDACQAAAAgBABQAAAAAAAAQgBABAAAAQAAABAAABIgCAEQgHAEgSAjQgFAKgBAQIgEAiIAAAaQAAAQgEAKIgKAVQgFAJgCAIIgBAUIgDAbQgCAMgDAKQgFAMgOAaQgNAYAEAZQADARgEAKIgCAEIAAAIQAAADgEAIQgBANgIAJQgDAEgBAEIgFAKQgKAQgBAFIgLAWIgGALQgCAGgGAGIgBAAIgBAEIgLAOIAAABQgCACAAAMIgSAbIgFAFIgFAEIgBAGIgGADIgCAGIgDACIgCAEQgRAuhDAwQgPAGgIAJQgIABgFAGIgLAMIghAlQgDAEgFADIgIADIgPAIIgSAGIgHAAQAAAAAAAAQgBAAAAABQgBAAAAAAQgBAAgBAAQAAAAAAAAQgBAAAAAAQAAABAAAAQAAABAAAAQAAACgHACQgGACgCACIgEADQgFAAgCABIgPAKIgOACQgSACgWAAIhugEQgbgCgXgJIgQgFQgJgGgFAAIgeAAQgjAAgHACQgKAEgYAZIgNAOQgDACgCAFIgDAEIgJAGQgJAGgJAAIgZAAQgrAAgIgDQgUgFgXgZIgHgGIgKgLQgGgHgQgJQgMgGgCgDQgKgLgDgCIgcgPIgZgLQgSgGgJgGQgVgLgEgFQgDgEgPgLIgPgTIgGgLIgCgHIABgBQAAgBAAAAQAAgBAAAAQgBAAAAgBQgBAAgBAAQgDgDAAgEIAAgHQgCgDgCAAIgFgGQgFgDgIABIgOABIgUAAQgLABgIAGQgDACAAAFIgHAHQgDAMgBACQgBABgJAAQgagFgOABQgJABgIgGQgMgIgEgBQgOgFgQgNIgLgJQgBgIgHgBIgBAAIgHgFIgIAAIgDgBQgIACADgEIgDgCIgCgBIgbgGQgPgDgJAAQgKAAgJAEIgSAHQgHAEgfADQgOABgVAJQgYAIgMADIgnAGIgVAAQgKAAgGACQgOAEgTABQgdAAAAAKQAAADADABIAGACIAFAFQADABAFAAQAdAAAXgEQAKgCARABQASABAJgCQAxgIADgCQANgGALgCQAFAAAHgEQAHgDAGgCIAoAAIAAASIgHAGIgLAFQgNAEgLAAIABAdQABATgRgCIgDAXIgIAMQgIAJgCAAQgHAAgCgFIgIgFIgJgIQgDgBgHAAQgKAAgHAJQgFAHgFACQgCABgIAAQgHAAgIgJQgHgKgKAAQgFAAgHAIQgJAGgGAAQgMAAgHgHQgHgIACgKQAAgIgCgBIgHgHQgCgCgQgCQgMgCgDgDIgGgIQgDgEAAgDQgDgMgEgHIgCgCQgDgIgDAAIgLAAQghAAAHAmQgBARgKAHIgIAFIgIAFQgBABgFAAQgIAAgNgEQgLgDgLgBQgSAAgEAGQgQAQgCAFQgCAEgLAMQgMAKgCAGQgEAJgDACIgGABIgHAGQgTAHgIALIgDADIgGAAIgCAFIgNAGIgZANIgeANQgKAEgUAOIgcASQgVAJgFACQgDAEgEAAQgHAAgBACIgKAHIgKADIgRALIgUAHQgHAEgWAAIgeAGQgOgEgHABQgMgBgLgHIgTgNIgZgSQgKgGgMgHIgVgJQgmgUgXgKQgXgMgYgCQgsgHgMAAQgvgDgEgCQgOgGgHgCQgLgDgMAAQgJAAgMADQgNAEgHABQgGAAgFgDIgMgJIgGgFIgEgHIgHgLQgBgEgGgCIgJgDQgGgFgPAAIgWABIgzgCQgLAAgQgEIgUgFQgTgCgagIQgFgDgGgPIgDgIQgDgFgDgDQgHgFgNgFIgQgIQgLgEgJgHIgUgJQgXgKgtgFQgggFgagCIgbgCQgNgBgJgFQgEgEgHgCQgEgBgDgDQgGgGgDgBQgDgGgGAAQgIABgFgBIg2gFQgMgCgOAAIgdAAQgTgBgFgBQgLgCgHgKQgKgNgKgEQgHgBgYAAIgXAAQgIAAgSADQgwALgGAAIgxgCIgVAIQgIAFgRAEQgIADgsANQgUABgKACQgJAEgFAAIgNAAQgRAAgFgCQgEgBgDgEQgGgGABgDQgBgcgGgPIgPgOIgHgJQgGgIAAgDIgPgtQgGgXgTgPQgQgNgWgEQgPgFgHAAIgNgCQgIgCgDgDIgHgGIgbgQQgFgCgIAAQgIAAgKADQgLADgFAAIguADIgLgBQgIgCgFgEIAAAAIgIAEIgDAAQgNgEgGAAQgaAFgOAAIgxgBQgIABgDgEQgHgEgEgKQgMgYgHgFIgZgFIgKgEIgGgEIgSgIQgOgEgKAAIg4gEQgKgBgLgFQgNgIgHAAIgNgIQgMgIgOAAQgLABgFAHIgGANQgCACgGAAQgQgBgPgQQgPgUgIgIQgKgJgKgFQgKgBAAgCQAAgBAAgBQAAgBAAAAQAAgBgBAAQAAAAAAgBIgDgCIgVgOQgJgGABgIQAAgMAIgEQAJgCAEgEQAGgEACgHQABgDAAgQQAAgNgCgIQgCgMgBgPQgBgJgNgDQgCAAgIgGQgGgGgDgBQgRgJgKgCIgSgJIgQgJIgOgEQgFgFgGAAQgOgEgLgCQgNgCgMgIIgigRQgbgLgKgEQgDgCgDAAIgIgDIgOAAIgagJIgagHQgJgDgPgNQgOgJgIgBQgHABgJADQgIADgHAAQgEAAgHgCIgLgFQgQgFgJAAQgKAAgDACIgFABQgJACABAEQABACgGAAQgCAEgDABIgQACQgJgBgbgFQgZgFgJAAIgPAAQgFAFgOAGQgNAEgEADQgIAGgEAIIgFAKQgCAGgHACQgGABgDACIgHAEIgPAEIgPAEIgMgFIgVAAQgZAAgSAGIgTAJQgJAFgJAEIgLAFIgKABQgGACgCADIgQAFIgWAJIgYALIgVAKIgYAKQgPAGgYAVQgQANgcAOQghARgQAKIgEADIgCAEQgEAAgCABIgMAKIgDAAQgBAAAAAAQgBAAAAAAQAAAAAAAAQgBABAAAAQAAAAgBABQAAAAAAABQAAAAAAABQAAAAAAAAIgLAHIgYAQQgCADgEAEIgIAFQgGAEgKALQgLAFgIAHQgcAdgFAHQgGALgFAWQgDATACAKQAAAOgCAMIgGAUIgMAYQgGAJgFATIgNAkQgEALAAAPQAAASAFANIAUAyQAHAQAKALIAHAQQAHAQgBARQgGAqAaAbQARASAEAGQAIAMAAARQAAAKgBAEIgFAKIgBACIgCAEIgDAIIgBACIgCAFIgCAGQgFAKAAAEIgCARQgBAFgBAMIgEAIQgDAFgCAFIgFAQIgPAUIgDAHQgEABAAAEIgFAHQgDADgBAFIAAAJIgJAPIgWAbIgNANQgCAAgDAMIgGAEIgDAFQgIAEACABIgOAIQgIACgYATIgeAbQgSANgSAGQgPAFgGAEQgHAEgMAFIgNAIQgNAIgDAAQgQAEgXAKQgNAFgTAAQgSAAgSgHgEAhnAAdQAQALgBAHQACAEAKAAIANgBQATAAADgDIAGgNQACgHAFgDIATgKQAMgHAFgFQAIgKAQgBQAJgBASgBQAHgBAUABQASABAGgKQAEgEAEgDIAEgFQADgDADgBIAagFQAHgDAIgMQADgEAHgFIAJgFIAUgOIAFgKIAEgBIAAgFIADAAIAUgWQAOgOAIAAIAGABIAHAGQADACAMAAQAPAAANgCQAJgBATAJIAWAAIAAgdQgIgQgFgGIgMgNIgEgGIgDgDQgCgMgCgDQgEgGgBgFIgBgPIAAgKQAAgHACgGIABgLQAAgCAIgGQACgHAPgLIAKgPQALgRAagPQAFgDASAAIATgTIAmgkQAFgFANgFIATgGQADgBAHgIIAJgFQALgJAFgCQAAgBAKgDIANgDQADgCAJgMIAAgOQgFgCgQAAQgpAAgMAJQgMAGgFASQgGALgQABIgfADQgQAAACADQACACgIAEQgFABgCACQgEADgHAIIgNALQgQARgCABIhHAZIgOAAIgPAEQgFAAgKADIgPAEIgOAEIgPAIQgRADgHAGQgIAEgSABIgoAAIgtAAQgJgBgQgEQgQgEgHAAIgxAAQgFAAgLgHIgIgGQgBgBgIAAQgIAAgGAEIgHADQgBAAAAAAQAAABAAAAQAAABAAAAQAAABABABIAAAJQgBAggBAEQgFALgLARQgNATgQAAIg2gDQgRAAgGABIgJACQgKADgDADIgdAVIgQAQQgKAHgMABIgjABIgMABIAAANQgBAJgBAEIgHAEQgCAEAAAJQAAAIACACIADADQADACABAEQAHAFAHAOIANAVQAHANACAMIADAWQgBAJAMADIAuAIQAFgBAHADQAGgBAFAEQANAFAFAHQAEAKAPABIAYADIAaAGIAEAAQAKAAAJAGgA0+g6QAAADADACIAGADIADADIAAAHQAFALAQAAIAKgBIAAgIIgPgUQgGgFgGgCIgFgCIgIAAQgDAEAAAFgAzkjcIAVAAQANAAANAEIAnAHQAJACAZAVQAUAOAPAAQAWAAAQASQANAQAAAUIAAAaQABABASAAQAOAAAggDQAdgDAXACQALAAAMgFIASgGIAWgGQAHgBAOgDQAhgBA+gMQAHgBAWAAIAZgIQAZgEAWABQAHgBAKAEQAIADAIAAQALAAAagEQAZgEAMAAIAOAAQAFAAAIAHIALAHQAIAEAIAAQAIAAAKgIIALgMQAGgIAFgLQAFgLAGgIQAFgIABgOIAEgYIABgXQAAgFADgJQACgIAAgFQAAgGgCgJQgDgNgEAAIgHAEQgIABgBACIgBACIgDAGIgEALIgGAFIgOAVIgEALQgHAHgLgBIgcAAIgNACIgHAAIgFgBQAAAAgBAAQAAAAAAABQgBAAABABQAAAAAAABQAAABgHABIgDgBQgBAAgBAAQAAAAAAABQgBAAABAAQAAABAAABQABABgHAAQgCAAgBAGQgFAEgSAJQgGAFgEAAIgRAAQgUAAgFgEQgCgBgFgJQgGgJAAgEQAAgFACgBIAGgHQADgFAAgMIAAgJQAAgEgDgBQgHgFgFgGQgHgLgCgBQgBgBgNAAQgIAAgPAFQgOACgFACIgSAIQgBAAAAAAQgBAAAAAAQgBAAAAAAQgBABAAAAIgEACIghgBQgFgBgHgHQgHgFgEAAIg1AAIgXgBIgQAAQgDAAgDgDQgMgKgCgCQgGgIAAgMIg4AAQgJAAgUgFQgUgFgKABQgNAAgDABIgOAKQgLABgYAAQgGAAgKAFQgJAEgGAAIgPACQgLAEgHAAQgiAAgJgEIgJgDIgKgIQgGgNgIgGQgFgFgrAAQgnABAAgLIADgIQAAAAABAAQAAgBAAAAQAAgBABAAQAAgBAAAAQABAAAAAAQAAgBABAAQAAAAABABQAAAAABAAIACAAQABgEADABIAFAAIAFAAQABAAAAgBQABAAAAAAQABAAAAgBQABAAAAgBQAEgCARABQAPAAAAgMQAAgNgBgFQgEgEAAgCIgEgEQgJgTgYABQgKAAgIAFQgLAHAFAKQgFAcgTAAQgFAAgOgDQgPgEgEAAQgYgDgGgSQgFgOgCgEIgHgSQgWgVgIAAQgDAAgDADQgEAEAAACQAAASAHAQQADAJAGAKQAEAFAAAJQAAAJgEAFQgFAGgGABQgFgDgEAAQAAgGgDgBQgEgBAAgDIABgFIgDgNIgEgTQgDgNgIgMIgQAAIAAAsQAAAGgFAMQgFAIgBALQAAAGAFAMQAEANAAAEQAAAKgJAHQgJAHAAAJQAAADAEAMQAAAGAGAIQAFAQAKAKQAEAFALAAIAOABQAJAAAKgBIARgCQAVgCAQACQAMACAVAKQAIADAbAAQAGAAAJAHQAJAGAFAAIAKgDQAKgCAGAAgAnmlFIAIAJQAFAHAFAAQAIAAAEgFQAEgFABgLQAAgEgGgEQgFgEgFAAIgHAEIgGACIgGAAgAjSlIQADAHAAAFIALAAIAKgDQAAgBAAAAQAAAAABgBQAAAAABgBQABAAABAAQACgDACAAIAOgDIAHgKIAAgNIgNAAQgEACgFAGIgDABIgEgBQAAAAAAABQgBAAAAAAQgBABAAAAQAAABgBABIAAACIgTABIgCAAgAhLoMIgEAAQgGAFgBADIgCACQgDAFABAIIACAGQAAAEgGAFIgHAGQgBAEAAAWQgCAHgEACQgJACgCACQgDACgDAFQgDAGAAAFQAAAJAJALIAHAHIAABAIAEACQALgBgBgSQAAgDACgFQACgFADgCIAOgHIAGgFIABgIQAAgGgDgGQgEgEAAgEQADgNABgKIgCgaQgBgFAEgHIAGgLIABgOQgBgMAFgBIAAgVQgDgBgFAAIgDAAIgDABgA5oo8QAIAJACAOIABARQACAHANAAQAHAAADgCQACgDAAgNQAAgMgBgCQgCgHgKgBQgJgBgFgFIAHABQgJgHAAgGIgJAAgAhApRQAAAAAAAAQgBAAAAAAQAAABAAAAQAAAAAAABQgCAAgDAFIgCADIgBAFIgHARQAAAMANAAQAKAAAEgMIAFgRIAAgOQgDgCgHAAQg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AAIgJAAQgEgBgLgJQgHgLgDgBIgFAAIgEgCIgCACIgEAEIAAAIQAAACAEAGIACAGQABACADgBIAAANIgOAAQgCgFgFAAIgJAAIgGgBIgDABgAivu+QgCgMAHgNQADgHAGgDIALgDQALgGARABQAKAAACgJQgBgJABgBQAJgGAUgBQAJgBARgGQAHgFARgGIALgGQABgCAAgJQAAgLgFgDQgCgBgIAAIgHAAQgLAAgDABQgGABgDAEQgJAJgJAAQgNgEgJAAQgKAAgDADIgJAFIgIADIgDAFQgEACgCAGIgBACQgCAEAAAHQgBALgDADQgCABgIAAQgNgEgDAAIgIAJQgDAGgBAHQAAADgCAIQgDAHAAADQgBAIAIAJIALAAIAAAAgAp5wCIgHABIABAFQgHAEAAAHQAAAPANAAQADAAAEgCIANgFQAAgBAAAAQAAgBAAAAQABgBAAAAQAAgBAAAAQABgBAAAAQAAAAABgBQAAAAABgBQAAAAABgBQABgCAFAAQACgEADAAQAFgFAGgBQAEgCABgDIAFgIQAHgKATgPQACgCAHAAIAJACIAUAAIAAgPIgZgDQgOgKgCAAQgCAAgDAEIgIADIgFAGIgFABIgBAEQgJAMgSgCQgCAGAAAIQABAGgCADIgDAGQgOgBgCACIgHAAIAAADgAxiwYIgEABIAAAIIABAAIgCADIgBAKQAAAIAEAGIAJALIAEAAIAAgEQAAgKACgFQADgIAAgEQAAgGgEgEIgBgCQgGgEgDAAIgCAAgAsAwZIAAABQgGACgBAEIgBAAIAAAPQgBAKADAEIABACQADACAEAAQALAAACgOIACgHIAEgPIgRgHIgBAAQAAAAgBAAQgBAAAAABQgBAAAAABQAAAAAAABgAxAxeIAEAAIABAKIABAVQAAAFACAJQAFAIAAAGIAJAAQABgGAMgLIAGgFQACgDAAgHQABgGgNgOIgPgMIgQAAgAupxcIgCAFIgEARIABAFQABAHACABIAGAHIAHAAIABgRQAAgHAFAAQABAAABgHQgBgHgDgEIgHgFIgIAAIAAAFgAscyKQgBAAgBABQgBAAgBAAQAAABAAAAQgBAAAAABQgCAAAAAFIgBAFQAAAGABACIAKAFQAFAEABAMIADAJQADAIAAADQABADAFAQIAIgGQAEgEAFAAIASAAQAHAAADgHQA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GAEIgEAEIgEAAQAAADAHAFQAAACAEACQAAABAAAAQgBABABAAQAAAAAAAAQABAAABAAIAEAAgAoS2XQAAADgDACQgDABABADQABAIgEAHIgCAFIgBABIgFACIgBABIgCAAIgDAFQgBAAAAAFQAAADADACQAEAAAAAIQADADALAAQAHAAAJgHQAIgGAFAAQAEAAAKAEQAMAAAHgQQAGgRAKgCIAOgCIAHgBIADAAQAAAAABgBQAAAAAAAAQAAgBAAAAQAAgBAAgBIAKgOQAFgHAAgGIgBgIQAAgBAAAAQAAgBgBAAQAAgBgBAAQAAAAAAgBIgPAAQgOABgEABIgIAGQgFABgCACQgDAEgGAMQgBAEgOAAIgfgDIgGgBQgEAAAAAEgAld2bIgBACIgCAEIADADIAAABQAAAPgGAGIAAAVIAHACIAEgCQADgDAGgMQAHgPAAgEQAAgEgCgBIgFgEIgFgHQgCgDgCAAIgFABgAmc12QAAABAAAAQAAAAAAAAQAAABAAAAQgBABAAAAQgBADAAACQAAAJAKAAIABAAQAGgBADgDIAGgHIAAgQIgRAAQAAAAAAAAQAAAAgBABQAAAAAAABQAAAAAAABIgEAGIgCAAgAxA2KIgCAIQAAADAKAGQAFADAJAAQAKAAAEgDIAGgGIABgDQABgHgIgDIgJgFIgXAAIgEAHgEgppgYXQgGAEAAAJQAAAAAAAAQgBAAAAAAQAAAAAAAAQAAABAAAAQgBACgBAFIADALQAAAGAFAFIAFADIAFADQAAACACADIAFACQAHAFAHAPIAFALIAFAEIABAGIgCAJQAAAFACADIAGAFQAFAEACADQAGgBAGgDIANgMQAHgFAEgEQAEgJAJAAQAGAAACAEIAIAFIACAEIAEADIADAAIAAAEIAIAAQAMAAAAgLQAAgHgDgDIgIgGQgEgDgHgBIgDgDIgGgEIgCgDIgFgEIgDgEIgEAAIAAgDIgIgKQgFgEgEgBQgUAAgDgCQgLgGgHgKQgSghgNAAQgJAAgFAGgAj12pQALANAMAAIAIAAIAEgEQACgEADABQABgBAAgBQABAAAAgBQABAAAAgBQAAAAABAAQADgCABgLQAAAAAAAAQABgBAAAAQABgBAAAAQABgBABAAQAAAAAAgBQAAAAABAAQAAgBABAAQAAAAABAAIAagHQANgGgBgBQACAAAAgKQAAgMgQgJIgJgEQgBAAgBgBQgBAAAAgBQgBAAAAgBQAAAAAAAAQAAgBAAgBQgBgBAAAAQAAAAgBgBQAAAAgBAAIgDACQgBgCgEAAIgLAAIAAAMQAAAEAEAEIAEAJQgLAAgGACIgLAAQAAgJgDgHIgGgNQgQgJgIAAQgIgBgJAIQgMALgEABQgLAGgEACIgBAAIgHgCIgLAGIgFACIAAANQgBAFACADQACAMANADQAJAEAdgFIAEAAQANAAAKALgA4j3QIgFABIAAALIAOALQABADABAIQAAADADACIAGAEIAMAAQgCgEACgEQACgEADgDQAKgHAAgFIgGgPQgCgFgKAAIgEAAgAvj3ZIAJAHQARANABAXIAHAAIAEgLIAAgLIADgWIgDgSQgBgRgDgHIgCgJQgDgGgEgBQgFgDgDgDQgFgDgDAAIgLgBQgHAAgCgBQgHgFgDgLQAAgFgIgLQgDgEgDgEIgEgHQAAAAAAAAQAAAAgBAAQAAAAgBAAQgBgBgBAAQgCABgFAFQgFAFgCAFQgCAFgDADIgCABIgBABIgEADIgBABIgBAKQAAALAHAHQAFAEANAHQALAGADAJIABAOQABAHABADQABACAGAEQAHADAEAAIADAAQAFAAADABgA5n3AQABAJADABIAJAEIALAAIAAgbIgFgFIgGAAQgEAAgDADIgBADIgDgBgA4q4dQgBAAAAALQAAAMAEACQACACANAAIAKAAIADgBQAFgCAGgIIAJgHQAHgDgBgJIgBgNQAAgEgDgDQgDgCgCgEQgDgJgDgCQgCgCgMAAIgPABIgBAAQgFACgCAHIAAAMQADgBALACQAMADgBAIQAAAFgEABQgCABgIABIgLAAIgFAAgAyS5PIAIAKIAMAGQAGACAJAAQARgBAEgNQACgHABgbIAAgdQgDgVgSAFQgKABgTgDQgDgBgEgDIgDgCQgDgBgMAAIgMAAQgCADgCAAIgGABQgGAAgCgDIgFgFQgGgGgIgFQgGgEgBgOIAAgUQgFgPgKgTQgEgHABgOIgEgYIAFgXIgBgLQgBgFgHgHQgIgFgBgDIgCgPQAAgDgOgSIgKgLQgLgJgEAAQgYgFgJgBQgbgFgIgBQgMAAgPgIQgTgLgKgDQgagKgHAAIgHgEIgEAAIgDgEIgPgKIgGgEIgSgNQgPgLgHgKIgMgYQgEgHgCgJQgBgGgDgCIgDgFQgCgLgEgFQgDgGgDgCIgBAAQgMgFgXgBIgcADQgKAAgCADQgEAFgHABIgOAAQgGAAgFAEIgOAQIgGAJIgJAGIgLAFQgHADgEAAQgMgBgOAGIgHAFIgJADIgDABQgDACgCADIgCACQACABABAJQABADADADIADACQAIAGABABQAHADAFAAQAFABAEgIIAAgEQAAgBAAgBQAAAAABAAQAAAAABAAQABAAABABQABgBACgFQAEgKAFgBQACgBANAAQASAAAbAQQAGADADAEIANAEIAWAMIAKAEQAGADAEAEIASAUQAHAHAHACIAJAHQACAAADAFIAHACQACAAADAEIAGAGQABADADAIIAIAJIAAAHIgBACQAAABAAABQAAAAABABQAAAAABABQAAAAABAAQADABABACIAEAFQAIABAEACQAEADAHACQADACAEAIIACACQAAAAAAABQAAAAAAAAQAAAAABAAQAAAAAAAAQADgCgBADIAAAFQAGgBAAALQgBAFABADIgBADQAAABAAAAQAAABABAAQAAABABAAQAAAAABAAQACABAAAKQABALACACQAFAHAPAGIAEAEQAEADAEgBIA/gDQAXAAATAEQAHACAGANIAIARIAQAOIAJAGQAEACACAHIADAPIAFABIAMARQAFAGACANQABAPADAHQACAFAOAIQAOAIADAEQAEAFgBANQABAEAMAHQAEAGADABIAKAEIASAKQAAgLAEgKQAGACAEAFgEgpfgZ5QAIAHAKABIAFAAIAPgCIAAgVQgCgBgDgLQgFgHgEgEQgPgHgDgJQgCgDgBgLQAAgKgHgFQgGgEgHgCIgOgDIAAgrIgCgUQgCgRgHgLIgJgKQgEgFgBgEIAAgCIgJACIgEABIgBAAQABAAABAAQAAAAAAABQABAAAAABQAAABAAAAQACAAADAIQADAGABADIgCAGQgCADAAAEQAAAGgDAIQgBAZgBAIQgDABgEgFIgIgHQgJgHgOAAQgPAAABAJIABAhIgBANQgBABgHAGQgIAEAAAUQAAAOACAGQACAEAHAIIAVAAIADgZQADgSAIgCQAAAGAFALQAAABAIANIABAIQAAAGACAEIAFAHQAEAGgBAFIASACQANAAADgEQACgEADABIAHgEQALAAAIAIgApJ9+QgFACgHAFIgBABIgCACQgGACgEADQAAABAAAAQgBABAAAAQAAABAAABQAAAAgBABQgCAGAAAOQAAARAEACIAQAAQAFgBANAfIAAALQABADAFADQADAIAAAJQAAAGgDALIgDAGQgCAFgBADQgJAFgHAAQgEAEABALQAAAJAIAFQALAGACAHIAHAOQAFAJAFgBQAFABAOgWQAIAAAGgFQAEgGAAgIIgDgRQAAgJAIgHQAGgIAGAAIAAgHIgIgIQgBgCAAgEIAAgIIAGgHIADgGIAAgHIgDgNQgCgCAAgIQgBgMAFgGQADgFAJgIIAAgIQgEABgDgFQgFgDgCAAIgUgBQgKgagOAAQgYAAgLADgEgpqgdRIgDAEIgBAAIgBACIgBACQgBADgBAGIABAHQABAGAFAHIAFAIQADAEAAAGQAAAJgEAEQgEAGAAAGQAAAKABABIANAKIANAEQAJADAFAAQAKAAADgCQADgDAAgLQAAgMgLgFQgMgHgMAEIABgUIgBgRIgDgVQgFgMgGgBIgCgBIgDAAIgCAAgEgotgdAIgCADQgEAGAAAKQgBAGACADIAAABQACACAHAAQALAAAAgMQAAgHgCgFQgDgGAAgDQgIAAgCACgArV+CIgDABIAAABIgCAJIADAAQAAARgBAHIAAAUIALAAQAKgDADgLIACgHIAAgNQgBgPgBgEQgFABgEgDIgGgDQgDAAgDADgEgoXgd/IgBABIAAAEQgCADAAAHQAAAHACADQACABgBAGQAFAAAHACIAEABQAEAAADgDQADgHAAgMQAAgLgDgEIgMgJIgHAAgEgqAge/QgHACACAGIAAAeQABAHgKAPQgLAOAAAGQAAADADAIQACAFAIAAQAJAAADgBIAAgKQgBgEgBgHIAAgFQAAAAABgBQAAAAAAgBQABAAAAgBQABAAABgBIACgDIAAgEIADAAQAEgDAHgBQAEAAADAGIAHAJQADgBAEgCQAEgDADgEQAFgJgBgOIAAgYQAAgKADgEQAEgFAAgFIAAgGQgCgFgEgDIgDAAQAAAAgBgBQAAgBAAAAQAAgBAAAAQgBAAAAAAQgFgCgGAAQgEAAgHADIgIAEIgCAGIgDAIIAAACIgBAAIAAAAIgBADIgDADIgEAAIgCACgEgSIgg8IgCADIgEAGIADAHQADAGgBAFQABAFgDAGQgDAGAAAGQAAARANADQATAFABAIIABAOQABAHADADIAGAHQAFAFAEAAQAOAAgDgMIAGAAQAJAFABADIANAAIABgQQABgJgIgDQgHgDgCgMIgCgJQgBgDgGAAIgSAAQgEgHABgKQgBgGgDgKQgDgLgDgDQgIgGgKADQAAgJgBgDIgIAAQgDgBgCADgEgHLghHQAIAGADABIAYAFQAEAAAKgDIAOAAIAaABQAEAAADgDQACgEAAgDQAAgGgFgJIgIgMQgCgHgDgCIgGgCIgIgGQgBgBAAgFQAAgGAEABQACgBAAgFIANgCQAIABAAADQAAABABABQAAAAAAABQAAAAAAAAQABABAAAAQAAAAABAAQAAAAABAAQAAAAABAAQABAAAAAAIABAHIADAGQABACAKAbIASAAQADAAAAgGIAAgLQAAgMgBgDQgEgEgFgKQgCAAgCgFQAAgBgBgBQAAAAgBgBQAAAAgBAAQAAgBAAAAQABgIgDADIgFgEQgFgGgDgBQgIgEABgDQgBgNgCgEIgDgCQAAgBAAAAQgBgBAAAAQAAAAAAAAQAAAAAAABIAAgHQgBAAgBAAQAAgBgBAAQAAAAAAgBQAAgBAAgBQAAgBAAAAQAAgBAAgBQgBAAAAgBQAAAAgBAAQAAAAgBAAQgBgBAAAAQgBgBAAAAQAAgBAAAAIgPgDQgGAAgCgCIgBgFIAAgOIABgLQAAgIgKgEQgKgDgCgBQgEgEACgLIgWABQgMAAABgMIgPAAQgFAEgEAHIgFAFIgCAIQgDACgDAOQgBAIgHgBIgQgDQgGAAAAABIgGABQAAAAgBAAQAAAAAAABQAAAAAAABQABAAAAABQAEADgNABQgBADgCADIgFADIgMAAQgMAAgGgDQgHgFgGAAQgGAAgEAIIAAAAIgBAAIAAADIgDAMQgEAJgEAFQgHAHAAAGIgBALIABAKIAYAAQADABADAIQAEAIAEABIAMAAQAIABAEADQAFAGAMAAQALAAABgBIAJgOQABAAABAAQABAAAAAAQABAAAAgBQAAAAAAgBIAAgDIAEgGQAEgGABgDQABgFAEgFQAGgGAFgCQARgIAJAAQAGAAAJAIQAIAHAAAIQAAAEgkAcIgSANQgPAKAAAJQAAADANALQABAEgBAGQACADAHAAIAIgDQAFgDAFAAQAGAAAHAGgEgXdgiiIgCAKIABAEIAGAFQABAEAGAAQAAATABAFQAAABASAGQABAAADADIAEACIADAEQAAAAAAAAQAAAAABAAQAAAAABAAQABABAAAAQAIgBAEgHQAFgLAEgEIACgCQgCgBgFAAIAAgGIgLgEQgOgBgDgIQgDgKgGgJIgPAAIgBAAIgEgCIgCgDQgBAAAAABQgBAAAAABQAAAAAAABQAAABAAABgEgYxgiMIACAGQADAGAIABQAJAAABgBQAEgEABgJIALgCQAGgCAAgHIAAgEIAAgEQgBgFgBgDQgEgHgKAAQgGAAgBACIgFAJIgCAEIgDAFIgBAAIgCABIgIACIgBABIgFAKIACAAQAAAAABAAQAAAAABAAQAAAAABABQAAAAAAAAgEgswgi0IgCABIgDAEQgBADAAAGQAAANAEAJQACAFAMAEIAOAAQABgEAAgOIAAgOIgIgEQgLgKgEAAQgEAAAAABgEguwglfQAMAKAAAJQAAAHgCALQgBAHAIAJQACACAMAEIAIACIAHADQADADAAAEQAAACAKACQADAFAKAGIAGAGQACABACAFQACABAEACIACADQABAFAFAAQADgBAFgKQAEgLAAgEQgBgIgFgEQgDgEgDgBIgIgCIgGgFIgEAAQgBAAAAAAQgBAAAAAAQgBgBAAAAQAAAAAAgBQgBgEgCAAIgFAAIgKgDQgDgBgBgDQAAgBAAAAQAAgBAAAAQgBgBAAAAQAAAAgBAAIgCgDIgDgCQgDgDAAgGQADgHAAgDIACgKQAAgIgDABQgCgBAAAAQgBAAgBgBQAAAAAAgBQAAAAAAAAQAAgBAAAAQAAAAAAAAQgBAAAAAAQgBAAAAAAQgBAAAAAAQgBgBAAAAQAAAAAAgBQAAgBAAgBIAAgHQAAgGADAAQACgCAAgGQAAgIgDgCQgNgHgCgCQgJgHgBgHQgBgCAAgOQAAgJACgDQABgCAKgJIAGgDIAHgCQAEAAACgDQABgCAAgGQAAgIgBgBQgEABgGgDQgPgHgDAAIgJADQgEAAgGAEQgEADgCAFQgFAFgHABQgPAFgIAAIgUAAQgDgDgCAAIgDABQgBAAAAAAQgBABAAAAQAAAAgBABQAAAAAAABQgBADgBAIQABANADAFQADAHALAGQAKAFAFAHQAFAIADAJIAAATQACAIARgBQAGACAKAHgEgT2gkhQgHAHgDAGQgDAIgGAJIAAAEIAZAAIAGgNQABgCAAgIQAAgKgBAAIgCgBIgCgBIgIAAIAAABgEgPJglLIAAABIgBABIAAAFIgDAQIAAAQIAJAAIAHgGQAAgDADgCQABAAAAAAQAAAAABgBQAAAAAAgBQAAAAAAgBQABgEAFAAIADgCQAEgFAAgEQAAgGgIgDQgLgEgDgHIgDAAQAAAGgFAEgEgI+gn8QAAAAgBAAQAAAAAAAAQAAABAAAAQgBAAAAABIgEADIgBAAQgCACAAADQAAADAEADIAFAGIAGAFIABAIQABACAEACIAFAEIAFAKIAKAAIAAgoQAAgBgBAAQAAAAAAgBQgBAAAAAAQgBAAgBAAIgDgCIAAgDIgDgBIgBgBQACgDgGgDIgKgCQgEABgDADgEgOjgo+QgGACAAAGQAAAJAGAbQgBAHgFAFQgHAFAAAIIAAAKQACAEAJABIAWAAIACAJQABAHAEAFQAJAIAOAAQALAAADgCIAAgOQgDgFgKgGQgIgGAAgIQAAgNAQAAIAKAAQAEABACAEQADAHABAQQAAAAABABQAAAAAAABQAAAAABAAQAAABABAAIADADIACAAIAEAAIACAEQACAAABAJQACAEAHgBQAJABAAgPQAAgKgDgFQgEgGAAgIIAAgJQABgBAGgDQAIgDgBgHQgDgKAAgEQAAgHADgDIAJgIQARgKAAgHQAAgGgDgEQgFgDgIAAQgFAAgBABIgEABIgGABIgEAGQgBAAAAAAQgBAAAAAAQAAAAAAABQAAAAAAAAQAAADgCADQgCACgCAIIgJADQgFABgDACQgCACgIAAIgIAAQgDgDACgKQAAgEgEgEQgGgEgDAAQgUAFgHABIgOADIgGABIgDgBIgEABgEgJigqyIgJAGQgHACgQABQgGAAgOAHIgEABIgMAHIgCABIgHADIgBAHQAAAEAGAIQAAADACADQABADAEADQAGADAYAAIAYAAQADgCAKABIAHgIQAAgEAEgCQACgBAFAAIANgDIALgCQAHgDAEAAIAAgLQAAAAAAAAQAAgBAAAAQgBAAAAgBQAAAAgBAAIgBgBQgFAAgCgGQAAgDgGACIgJABQgEgBgCgEIgBgHQgFgGgCgBQAAgBgIAAQgGABgCABgEgMHgtCIAAAEIAAAEIAAAFQAAAPAAABQADADASALQALAGADAEQAGALAGAAIAHgBQALgCALgIQAOgLAAgKQAAgGgDgDIgHgHIgJgFIgIgCQAAAAgBAAQgBgBAAAAQgBgBAAAAQAAgBAAAAQAAAAAAgBQAAAAgBAAQAAAAAAAAQAAAAgBAAIgEABIgDgEIgHgEQgMgHgHAAQgGAAgJAGIgEgBQgEAAgCAEgEAAEgtvIAMANQAHAIAKAAIAQgEQAGgBANAAIAQgGQAFgDAAgPQAAgFgGgIIgkAAQgCAAgDADIgGAHQgLAFgIADIgDAAIAAAAIgBgEIgJAAgEgROgvZQgJACgEAGIgLAKQgFAFgCAFIgCADIgJAHQgDACAAATIAAAKQABAFAHACIAMAAQACABAFAGIADAFIADAEQACACACAHQAGAGALABIASAAQAAgOAFgEQABgCAIgCQAHgCABgBQAFgLAAgeIACgUQAAgMgGgEIgQgGQgGgDgKAAQgJAAgJADg");
	this.shape_10.setTransform(344,360);

	this.timeline.addTween(cjs.Tween.get(this.shape_10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(639,359,1282.1,722);
// library properties:
lib.properties = {
	id: '260008AAFD681042A9806C3297BB23AC',
	width: 1280,
	height: 720,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['260008AAFD681042A9806C3297BB23AC'] = {
	getStage: function() { return exportRoot.getStage(); },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}



})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;