package backend.hobbiebackend.service;

import backend.hobbiebackend.model.entities.Admin;
import backend.hobbiebackend.model.entities.AppClient;
import backend.hobbiebackend.model.entities.BusinessOwner;
import backend.hobbiebackend.model.entities.UserEntity;
import org.springframework.scheduling.annotation.Async;

public interface NotificationService {
    @Async
    void sendNotification(UserEntity userEntity);
    public void sendRegistrationNotification(AppClient appClient);

    void sendNotificationTOBussinessUser(BusinessOwner businessOwner);
    void sendNotificationTOAdmin(Admin admin);
}
