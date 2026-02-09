//NS = (document.layers) ? 1 : 0;
//IE=true; //mis par DS_de_M
IE = (document.all) ? 1: 0;

var whitespace = " \t\n\r";
 
var Ausgabefenster = parent.frames['main'];
var Eingabefenster = parent.frames['head'];

/*
function initDocumentObject()
 {  
 	Ausgabefenster = parent.frames['main'];
	Eingabefenster = parent.frames['head'];
 }
*/

 function suchen( str ) {
 	var gefunden = true; 
 	var s = "";
 	var q = "";
 	s = str.toLowerCase();
 	q = Suchstring.toLowerCase();
 	arrayOfStrings = q.split(" ");
    for (var i=0; i < arrayOfStrings.length; i++) {
           gefunden = gefunden &&  s.indexOf( arrayOfStrings[i] ) > -1;
    }
	return( gefunden );
 }


function charInString (c, s) {
   for (i = 0; i < s.length; i++) {
	   if (s.charAt(i) == c) 
			return true;
    }
    return false
}


function stripInitialWhitespace (s) {
	var i = 0;
	while ((i < s.length) && charInString (s.charAt(i), whitespace))
       i++;
    return s.substring (i, s.length);
}

function AusgabeTrefferliste() {
	var m = 1;
 	if (IE) {
		Suchstring = stripInitialWhitespace (parent.frames['head'].document.Suchformular.Suchstring.value);
 	}
	else {
		Suchstring = stripInitialWhitespace (parent.frames['head'].document.layers['searchdiv'].document.Suchformular.Suchstring.value);
	} 
 	Ausgabefenster.document.open();
 	Ausgabefenster.document.writeln('<html><head>');
 	Ausgabefenster.document.writeln('<title>R&eacute,sultat de la recherche</title><link rel="STYLESHEET" type="text/css" href="styles.css">');
	Ausgabefenster.document.writeln('</head><body><div id="topset"></div>');
 	Ausgabefenster.document.writeln('<div id="tabellespanner">');
 	Ausgabefenster.document.writeln('</div>');
 	Ausgabefenster.document.writeln('<div id="body">');
 	Ausgabefenster.document.writeln('<table cellpadding="0" cellspacing="0" border="0" width="383">');
 	Ausgabefenster.document.writeln('<tr>');
 	Ausgabefenster.document.writeln('<td height="50" align="left" class="whitetextbold" valign="top">Résultat de la recherche : ', Suchstring, '</td>');
 	Ausgabefenster.document.writeln('</tr>');
	for (var i=1 ; i<entree.length; i++) {
	   if ( suchen( entree[i].Title + " " + entree[i].Keywords + " " + entree[i].Description) ) {
 			Ausgabefenster.document.writeln('<tr>');
 			Ausgabefenster.document.writeln('<!-- Dynamische Content :Begin-->');
 			Ausgabefenster.document.writeln('<td height="30">');
 			Ausgabefenster.document.writeln('<span class="redtextbold">'+m+'&nbsp;&nbsp;</span>',entree[i].Formatieren() );
 			m++;
 			Ausgabefenster.document.writeln('</td>');
 			Ausgabefenster.document.writeln('<!-- Dynamische Content :End-->');
 			Ausgabefenster.document.writeln('</tr>'); 
 		}
	 }
 	if (m > 1)	 // suchergebnis > null
 		{
 		Ausgabefenster.document.writeln('<tr>')
 		Ausgabefenster.document.writeln('<td height="40" align="right"></td>');
 		Ausgabefenster.document.writeln('</tr>');
 		Ausgabefenster.document.writeln('</table>');
 		Ausgabefenster.document.writeln('</div>');
 		//Ausgabefenster.document.writeln('<script language="JavaScript" src="initObject.js"></script>');
 		Ausgabefenster.document.writeln('</body>');
 		Ausgabefenster.document.writeln('</html>');
 		Ausgabefenster.document.close();
 	}
	 else	// suchergebnis = null
 {
 Ausgabefenster.document.open();
 Ausgabefenster.document.writeln('<html>');
 Ausgabefenster.document.writeln('<head>');
 Ausgabefenster.document.writeln('<title>Résultat de la recherche</title>');
 Ausgabefenster.document.writeln('<link rel="STYLESHEET" type="text/css" href="styles.css">');
Ausgabefenster.document.writeln('</head>');
 Ausgabefenster.document.writeln('<body>');
 Ausgabefenster.document.writeln('<div id="topset">');
Ausgabefenster.document.writeln('</div>');
 Ausgabefenster.document.writeln('<div id="tabellespanner">');
Ausgabefenster.document.writeln('</div>');
 Ausgabefenster.document.writeln('<div id="body">');
 Ausgabefenster.document.writeln('<table cellpadding="0" cellspacing="0" border="0" width="383">');
 Ausgabefenster.document.writeln('<tr>');
 Ausgabefenster.document.writeln('<td height="50" align="left" class="whitetextbold" valign="top">Résultat de la recherche : 0 terme trouvé </td>');
 Ausgabefenster.document.writeln('</tr>');
 Ausgabefenster.document.writeln('<tr>');
 Ausgabefenster.document.writeln('<td height="30"><span class="redtextbold">Aucun terme trouvé répondant à votre clé de recherche !<br><br>Ré-essayez avec d´autres mots-clés<br><br>Merci</span></td>');
 Ausgabefenster.document.writeln('</tr>');
 Ausgabefenster.document.writeln('</table>');
 Ausgabefenster.document.writeln('</div>');
 //Ausgabefenster.document.writeln('<script language="JavaScript" src="initObject.js"></script>');
 Ausgabefenster.document.writeln('</body>');
 Ausgabefenster.document.writeln('</html>');
 Ausgabefenster.document.close();
 }

}
 
 function Pruefen()
 {
 	if (IE) {
 		if (parent.frames['head'].document.Suchformular.Suchstring.value.length < 3) {
			alert("Veuillez entrer au moins 3 caractères !");
			Eingabefenster.document.Suchformular.Suchstring.focus(); 
		} 
		else {
			 AusgabeTrefferliste();
		}	
 	}
	else
	{	
		if (parent.frames['head'].document.layers['searchdiv'].document.Suchformular.Suchstring.value.length < 3) {
			alert("Veuillez entrer au moins 3 caractères !");
			parent.frames['head'].document.layers['searchdiv'].document.Suchformular.Suchstring.focus(); 
		} 
		else {
			AusgabeTrefferliste();
		}	
	}
 }
 
 
 function Suchbegriff()
 {
 Pruefen(); 
	return (false); 
}

 function Formatieren()
 {
 {
 var e = "";
 e = e + "<a href=\"" + this.Url + "\" class='blacktextbold'>";
 e = e + "" + this.Title;
 e = e + "</a>\n";
 if ( this.Description )
 	e = e + "<span class='blacktextsmall'><br>&nbsp;&nbsp;&nbsp;&nbsp;" + this.Description + "<br></span>";
 }
 return(e);
 }


 function Element(Url,Title,Description,Keywords) {
 	this.Url = Url; this.Title = Title; this.Description = Description; this.Keywords = Keywords; this.Formatieren = Formatieren;
 }

 entree    = new Array();