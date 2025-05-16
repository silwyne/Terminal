package com.terminal;

import com.terminal.graphics.background.BackgroundImage;
import com.terminal.graphics.panel.BackgroundPanel;
import com.terminal.graphics.panel.TransparentPanel;

import javax.swing.*;
import java.awt.*;

public class Main {

    static final private String TEST_TEXT = "Hi this is a test text !";

    public static void main(String[] args) {
        SwingUtilities.invokeLater(Main::render);
    }

    private static void render() {
        JFrame frame = new JFrame("Two Panels in Full Screen");
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setMinimumSize(new Dimension(700, 500));
        frame.setSize(new Dimension(700, 500));
        frame.setResizable(false);
        frame.setLocationRelativeTo(null);
        frame.setUndecorated(false);


        BackgroundImage backgroundImage = BackgroundImage.builder()
                .setImagePath("/background/sunset-alone-in-desert.jpg")
                .setImageWidth(700)
                .setImageHeight(500)
                .build();

        BackgroundPanel mainPanel = new BackgroundPanel(backgroundImage);
        mainPanel.setLayout(new GridLayout(1, 2));
        mainPanel.setBackground(Color.BLUE);

        TransparentPanel panel1 = new TransparentPanel();
        panel1.add(new JLabel(TEST_TEXT));
        panel1.setBackground(Color.CYAN);
        panel1.setBackground(new Color(255, 255, 255, 90));

        TransparentPanel panel2 = new TransparentPanel();
        panel2.add(new JLabel(TEST_TEXT));
        panel2.setBackground(Color.ORANGE);
        panel2.setBackground(new Color(0, 0, 0, 90));

        mainPanel.add(panel1);
        mainPanel.add(panel2);

        frame.add(mainPanel);
        frame.pack();
        frame.setVisible(true);

    }
}
