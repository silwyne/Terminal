package com.terminal;

import com.terminal.graphics.background.BackgroundImage;
import com.terminal.graphics.panel.BackgroundPanel;
import com.terminal.graphics.panel.TransparentPanel;

import javax.swing.*;
import javax.swing.border.TitledBorder;
import java.awt.*;

public class Main {

    static final private String TEST_TEXT = "Hi this is a test text !";
    static final private int TITLE_FONT_SIZE = 12;
    static final private int SCREEN_MINIMUM_WIDTH = 800;
    static final private int SCREEN_MINIMUM_HEIGHT = 600;


    public static void main(String[] args) {
        SwingUtilities.invokeLater(Main::render);
    }

    private static void render() {
        JFrame frame = new JFrame("Two Panels in Full Screen");
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setMinimumSize(new Dimension(SCREEN_MINIMUM_WIDTH, SCREEN_MINIMUM_HEIGHT));
        frame.setSize(new Dimension(SCREEN_MINIMUM_WIDTH, SCREEN_MINIMUM_HEIGHT));
        frame.setResizable(false);
        frame.setLocationRelativeTo(null);
        frame.setUndecorated(false);


        BackgroundImage backgroundImage = BackgroundImage.builder()
                .setImagePath("/background/sunset-alone-in-desert.jpg")
                .setImageWidth(SCREEN_MINIMUM_WIDTH)
                .setImageHeight(SCREEN_MINIMUM_HEIGHT)
                .build();

        BackgroundPanel mainPanel = new BackgroundPanel(backgroundImage);
        GridLayout gridLayout = new GridLayout(3, 4);
        mainPanel.setLayout(gridLayout);
        mainPanel.setBackground(Color.BLUE);

        TransparentPanel infoPanel = new TransparentPanel();
        TitledBorder infoPanelBorder = BorderFactory.createTitledBorder(
                BorderFactory.createEtchedBorder(),
                "Info",
                TitledBorder.LEFT,
                TitledBorder.TOP,
                new Font("Algerian", Font.BOLD, TITLE_FONT_SIZE),
                Color.BLACK
        );
        infoPanel.setBorder(infoPanelBorder);
        infoPanel.add(new JLabel(TEST_TEXT));
        infoPanel.setBackground(Color.CYAN);
        infoPanel.setBackground(new Color(255, 255, 255, 90));


        TransparentPanel consolePanel = new TransparentPanel();
        TitledBorder border2 = BorderFactory.createTitledBorder(
                BorderFactory.createEtchedBorder(),
                "Console",
                TitledBorder.LEFT,
                TitledBorder.TOP,
                new Font("Algerian", Font.BOLD, 12),
                Color.BLACK
        );
        consolePanel.setBorder(border2);
        consolePanel.add(new JLabel(TEST_TEXT));
        consolePanel.setBackground(Color.ORANGE);
        consolePanel.setBackground(new Color(0, 0, 0, 90));


        TransparentPanel guiPanel = new TransparentPanel();
        TitledBorder border3 = BorderFactory.createTitledBorder(
                BorderFactory.createEtchedBorder(),
                "GUI",
                TitledBorder.LEFT,
                TitledBorder.TOP,
                new Font("Algerian", Font.BOLD, 12),
                Color.BLACK
        );
        guiPanel.setBorder(border3);
        guiPanel.add(new JLabel(TEST_TEXT));
        guiPanel.setBackground(Color.ORANGE);
        guiPanel.setBackground(new Color(0, 0, 0, 90));


        GridBagConstraints gridBagConstraints = new GridBagConstraints();
        gridBagConstraints.fill = GridBagConstraints.BOTH;
        mainPanel.add(infoPanel, gridBagConstraints);
        mainPanel.add(guiPanel, gridBagConstraints);
        mainPanel.add(consolePanel, gridBagConstraints);


        frame.add(mainPanel);
        frame.pack();
        frame.setVisible(true);
    }
}
