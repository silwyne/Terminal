package com.terminal.graphics.background;

public class BackgroundImageBuilder {

    private String imageFilePath;
    private int imageWidth;
    private int imageHeight;

    public BackgroundImageBuilder() {}

    public BackgroundImageBuilder setImagePath(String imagePath) {
        this.imageFilePath = imagePath;
        return this;
    }

    public BackgroundImageBuilder setImageWidth(int imageWidth) {
        this.imageWidth = imageWidth;
        return this;
    }

    public BackgroundImageBuilder setImageHeight(int imageHeight) {
        this.imageHeight = imageHeight;
        return this;
    }

    public BackgroundImage build() {
        return new BackgroundImage(this.imageFilePath, this.imageWidth, this.imageHeight);
    }

}
