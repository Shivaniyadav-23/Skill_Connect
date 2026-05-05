package backend.hobbiebackend.service.impl;

import backend.hobbiebackend.model.entities.Admin;
import backend.hobbiebackend.model.entities.AppClient;
import backend.hobbiebackend.model.entities.BusinessOwner;
import backend.hobbiebackend.model.entities.UserEntity;
import backend.hobbiebackend.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.text.SimpleDateFormat;
import java.util.Calendar;

@Service
public class NotificationServiceImpl implements NotificationService {
    private final JavaMailSender javaMailSender;

    @Autowired
    public NotificationServiceImpl(JavaMailSender javaMailSender) {
        this.javaMailSender = javaMailSender;
    }

    @Override
    public void sendNotification(UserEntity userEntity) {
        SimpleMailMessage mail = new SimpleMailMessage();
        String mailBody = "http://localhost:4200/password/" + userEntity.getId();
        mail.setTo(userEntity.getEmail());
        mail.setFrom("findyourhobbie@gmail.com");
        mail.setSubject("Change your password");
        mail.setText("Click the link to reset your password: " + mailBody);

        javaMailSender.send(mail);
    }

    @Override
    public void sendRegistrationNotification(AppClient appClient) {
        SimpleMailMessage mail = new SimpleMailMessage();
        mail.setTo(appClient.getEmail());
        mail.setFrom("findyourhobbie@gmail.com");
        mail.setSubject("Successfully registered!!!");
        mail.setText("Hello " + appClient.getFullName() + " You are successfully resgister with us!!");
        javaMailSender.send(mail);
    }

    @Override
    public void sendNotificationTOBussinessUser(BusinessOwner businessOwner) {
        SimpleMailMessage mail = new SimpleMailMessage();
        mail.setTo(businessOwner.getEmail());
        mail.setFrom("findyourhobbie@gmail.com");
        mail.setSubject("Successfully Registered in Business Account");
        mail.setText(" Hello "+businessOwner.getBusinessName()+" You are successfully resgister with us!!. Create a new Hobby" );

        javaMailSender.send(mail);
    }

    @Override
    public void sendNotificationTOAdmin(Admin admin) {
        SimpleMailMessage mail = new SimpleMailMessage();
        mail.setTo(admin.getEmail());
        mail.setFrom("findyourhobbie@gmail.com");
        mail.setSubject("Successfully Registered as a Admin");
        mail.setText(" Hello "+admin.getFullName()+" You are successfully resgister with us!!Approve Hobby for users " );

        javaMailSender.send(mail);
    }


}