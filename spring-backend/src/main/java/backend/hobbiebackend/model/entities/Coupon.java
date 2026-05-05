package backend.hobbiebackend.model.entities;

import backend.hobbiebackend.model.entities.enums.CouponNameEnum;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "Coupons")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Coupon extends BaseEntity{
    private String name;
    private BigDecimal discountedPrice;
}
