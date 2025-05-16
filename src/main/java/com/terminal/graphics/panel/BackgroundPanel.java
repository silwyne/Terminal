package com.terminal.graphics.panel;

import com.terminal.graphics.background.BackgroundImage;

import javax.swing.*;
import java.awt.*;

public class BackgroundPanel extends JPanel {

    private final BackgroundImage backgroundImage;


    public BackgroundPanel(BackgroundImage backgroundImage) {
        this.backgroundImage = backgroundImage;
    }


    @Override
    public void paintComponent(Graphics g)
    {
        super.paintComponent(g) ;

        /*
        Avoiding interrupting the swing workload
        by creating a copy and not casting from Graphics
        using create() function !
         */
        Graphics2D g2 = (Graphics2D) g.create();

        this.backgroundImage.draw(g2);

        g2.dispose();

    }
}
