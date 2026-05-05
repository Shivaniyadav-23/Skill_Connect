package backend.hobbiebackend.service.impl;

import backend.hobbiebackend.model.entities.Coupon;
import backend.hobbiebackend.model.entities.enums.CouponNameEnum;
import backend.hobbiebackend.model.repostiory.CouponRepository;
import backend.hobbiebackend.service.CouponService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class CouponServiceImpl implements CouponService {
    private final CouponRepository couponRepository;

    @Autowired
    public CouponServiceImpl(CouponRepository couponRepository) {
        this.couponRepository = couponRepository;
    }

    @Override
    public List<Coupon> seedCooupons() {
        List<Coupon> seededUsers = new ArrayList<>();
        if (couponRepository.count() == 0) {
            Coupon c1 = new Coupon();
            c1.setName(String.valueOf(CouponNameEnum.SAVE100));
            c1.setDiscountedPrice(BigDecimal.valueOf(100));


            Coupon c2 = new Coupon();
            c2.setName(String.valueOf(CouponNameEnum.SAVE500));
            c2.setDiscountedPrice(BigDecimal.valueOf(500));

            Coupon c3 = new Coupon();
            c3.setName(String.valueOf(CouponNameEnum.SAVE1000));
            c3.setDiscountedPrice(BigDecimal.valueOf(1000));

            couponRepository.save(c1);
            couponRepository.save(c2);
            couponRepository.save(c3);

            seededUsers.add(c1);
            seededUsers.add(c2);
            seededUsers.add(c3);
        }
        return seededUsers;
    }
    @Override
    public BigDecimal applyCoupon(BigDecimal price , String coupon) {
//       CouponNameEnum couponNameEnum= CouponNameEnum.valueOf(coupons.toUpperCase());
        Optional<Coupon> couponObject  = this.couponRepository.findByName(coupon);

       if(couponObject.isPresent()){
           if (price.compareTo(couponObject.get().getDiscountedPrice())<0){
               return price;
           }
          price = price.subtract(couponObject.get().getDiscountedPrice());
       }else {
           return price;
       }
        return price;
    }

//    private BigDecimal calculateDiscount(BigDecimal price, CouponNameEnum couponNameEnum) {
//        BigDecimal discount;
//        switch (couponNameEnum){
//            case SAVE100:
//                discount = BigDecimal.valueOf(100);
//                break;
//            case SAVE500:
//                discount = BigDecimal.valueOf(500);
//                break;
//            case SAVE1000:
//                discount =BigDecimal.valueOf(1000);
//                break;
//            default:
//                return price;
//        }
//        if (price.compareTo(discount)<0){
//            return price;
//        }
//        return price.subtract(discount);
//    }

}
