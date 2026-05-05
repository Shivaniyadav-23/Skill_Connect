package backend.hobbiebackend.model.repostiory;

import backend.hobbiebackend.model.entities.Coupon;
import backend.hobbiebackend.model.entities.enums.CouponNameEnum;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CouponRepository extends JpaRepository<Coupon, Long> {

//    Optional<Coupon> findByName(CouponNameEnum couponNameEnum);
    Optional<Coupon> findByName(String coupon);
}
