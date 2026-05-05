package backend.hobbiebackend.model.repostiory;

import backend.hobbiebackend.model.entities.Admin;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface Admin_Repo extends JpaRepository<Admin,Long> {

}
