package backend.hobbiebackend.service;

import backend.hobbiebackend.model.entities.Coupon;
import backend.hobbiebackend.model.entities.enums.CouponNameEnum;

import java.math.BigDecimal;
import java.util.List;

public interface CouponService {

    List<Coupon> seedCooupons();

    BigDecimal applyCoupon(BigDecimal price, String coupon);

}
