package backend.hobbiebackend.model.entities;

import backend.hobbiebackend.model.entities.enums.GenderEnum;

import javax.persistence.Entity;
import javax.persistence.Table;
import java.util.List;

@Entity
@Table(name = "Admin_table")
public class Admin extends UserEntity{
    private String fullName;
    private GenderEnum gender;

    public Admin(String username, String email, List<UserRoleEntity> roles, String password, String fullName) {
        super(username, email, roles, password);
        this.fullName = fullName;
    }

    public Admin(String fullName) {
        this.fullName = fullName;
    }

    public Admin() {

    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public GenderEnum getGender() {
        return gender;
    }

    public void setGender(GenderEnum gender) {
        this.gender = gender;
    }
}
