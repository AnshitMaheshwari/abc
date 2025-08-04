var a="" , b="",c="",d="",r="";
    
function getnumber(p){          //button press & function call then the numbers value is stored in p.

     a=a+p;
     document.getElementById("text").value=a;  //the value of a is display in the text box
}

function oper(q){  //operator use in the calculter and operater value stored in oter variable.
    b=q;

    c=document.getElementById("text").value;  // the operator value stored in the variable c .
    
    
document.getElementById("text").value=b;

a="";

}


function calculate(){
    d=document.getElementById("text").value;

    if(b=="+")
	{
	 r= parseFloat(c)+parseFloat(d);
	}
    else if(b=="-")
	{
	r = parseFloat(c)-parseFloat(d);
	}
	else if(b=="X")
	{
	r = parseFloat(c)*parseFloat(d);
	}
	else if(b=="/")
	{
	r = parseFloat(c)/parseFloat(d);
	}

    document.getElementById("text").value = r;

    a="";
    b="";
    c="";
    d="";
    r="";


}


function check(){
	//alert("hello");
	document.getElementById("text").value="";
}