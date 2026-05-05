package backend.hobbiebackend.model.dto;

import backend.hobbiebackend.model.entities.Category;
import backend.hobbiebackend.model.entities.Location;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AdminHobbyDto {

    private String name;
    private String slogan;
    private String intro;
    private String description;
    private Category category;
    private String creator;
    private BigDecimal price;
    private Location location;
    private String profileImgUrl;
    private String galleryImgUrl1;
    private String galleryImgUrl2;
    private String galleryImgUrl3;
    private String profileImg_id;
    private String galleryImg1_id;
    private String galleryImg2_id;
    private String galleryImg3_id;
    private String contactInfo;

    public AdminHobbyDto(String username, String slogan, String intro, String description, Category category, String creator, BigDecimal price, Location location, String profileImgUrl, String galleryImgUrl1, String galleryImgUrl2, String galleryImgUrl3, String profileImgId, String galleryImg1Id, String galleryImg2Id, String galleryImg3Id, String contactInfo, String username1, boolean approved) {
    }
}
