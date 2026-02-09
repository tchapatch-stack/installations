import java.applet.Applet;
import java.awt.*;

public class poly extends Applet {
    public void paint (Graphics g)    {
int i; //valeur des X
int compteur = 0;
double angle=0; 
int pos_x[] = new int [50];// crée un tableau de 51 valeurs .
int pos_y[] = new int [50]; // crée un tableau de 51 valeurs.
for (i=10;i<=110;i=i+2) 
{
pos_x[compteur] = i ;
pos_y[compteur]=(int)(150-100*Math.sin(angle));//valeur entière
compteur++; // incrémente le compteur du tableau
angle +=0.2; // incrémente l'angle de 0.2 radian
}
g.drawPolygon (pos_x,pos_y,50);//trace une sinusoïde de 100 d'amplitude
g.drawLine ( 10,150,110,150);//trace l'axe des X

}