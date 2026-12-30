#include <graphics.h>
#include <conio.h>
int main()
{
    int gd = DETECT, gm;
    initgraph(&gd, &gm, "");

    // 1. New Moon
    setcolor(DARKGRAY);
    setfillstyle(SOLID_FILL, DARKGRAY);
    fillellipse(100, 120, 35, 35);

    // 2. Small Crescent
    setcolor(YELLOW);
    setfillstyle(SOLID_FILL, YELLOW);
    fillellipse(250, 120, 35, 35);

    setcolor(BLACK);
    setfillstyle(SOLID_FILL, BLACK);
    fillellipse(235, 120, 35, 35);

    // 3. Big Cresant
    setcolor(YELLOW);
    setfillstyle(SOLID_FILL, YELLOW);
    fillellipse(400, 120, 35, 35);

    setcolor(BLACK);
    setfillstyle(SOLID_FILL, BLACK);
    fillellipse(365, 120, 35, 35);

    // 4. Full Moon
    setcolor(YELLOW);
    setfillstyle(SOLID_FILL, YELLOW);
    fillellipse(550, 120, 35, 35);

    setcolor(BLACK);
    setfillstyle(SOLID_FILL, BLACK);
    fillellipse(495, 120, 20, 35);


    // Title
    setcolor(WHITE);
    outtextxy(230, 30, "PHASES OF THE MOON");

    // Labels
    outtextxy(65, 175, "New Moon");
    outtextxy(195, 175, "Small Crescent");
    outtextxy(355, 175, "Big Cresant");
    outtextxy(495, 175, "Full Moon");

    getch();
    closegraph();

    return 0;
}