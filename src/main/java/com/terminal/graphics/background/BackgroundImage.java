package com.terminal.graphics.background;

import javax.imageio.ImageIO;
import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.IOException;
import java.util.Objects;

public class BackgroundImage {

    private final BufferedImage bufferedImage;
    private final String imageFilePath;
    private final int imageWidth;
    private final int imageHeight;


    BackgroundImage(String imageFilePath, int imageWidth, int imageHeight) {
        this.imageFilePath = imageFilePath;
        this.imageWidth = imageWidth;
        this.imageHeight = imageHeight;
        this.bufferedImage = getCompatibleImage();
    }


    public static BackgroundImageBuilder builder() {
        return new BackgroundImageBuilder();
    }


    private BufferedImage getCompatibleImage() {

        try {
            BufferedImage originalImage = getBufferedImage(this.imageFilePath);

            // Get the GraphicsConfiguration of the current screen
            GraphicsEnvironment ge = GraphicsEnvironment.getLocalGraphicsEnvironment();
            GraphicsDevice gd = ge.getDefaultScreenDevice();
            GraphicsConfiguration gc = gd.getDefaultConfiguration();

            BufferedImage compatibleImage = gc.createCompatibleImage(
                    this.imageWidth,
                    this.imageHeight,
                    Transparency.OPAQUE
            );

            // Draw the original image onto the compatible image, scaling it to fit
            Graphics2D g2d = compatibleImage.createGraphics();
            g2d.drawImage(originalImage, 0, 0, this.imageWidth, this.imageHeight, null);
            g2d.dispose();

            return compatibleImage;

        } catch (Exception e) {
            throw new RuntimeException("Failed to load background image: " + this.imageFilePath, e);
        }
    }


    public void draw(Graphics2D g2) {
        g2.drawImage(this.bufferedImage, 0, 0, null);
    }


    private BufferedImage getBufferedImage(String imagePath)
    {
        BufferedImage image = null;
        try{
            image = ImageIO.read(Objects.requireNonNull(getClass().getResourceAsStream(imagePath)));
        } catch (IOException e){
            e.printStackTrace(System.out);
        }
        return image ;
    }

}
