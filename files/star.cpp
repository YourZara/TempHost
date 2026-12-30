#include <graphics.h>
#include <conio.h>

int main()
{
    int gd = DETECT, gm;
    initgraph(&gd, &gm, "");
    

    setcolor(LIGHTBLUE);

    line(300, 50, 420, 400);
    line(420, 400, 100, 180);
    line(100, 180, 500, 180);
    line(500, 180, 180, 400);
    line(180, 400, 300, 50);

    
    setcolor(YELLOW);
    
    circle(300, 50, 5);
    circle(500, 180, 5);
    circle(420, 400, 5);
    circle(180, 400, 5);
    circle(100, 180, 5);


    setcolor(WHITE);
    outtextxy(260, 445, "MY STAR");

    getch();
    closegraph();

    return 0;
}