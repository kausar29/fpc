 using System;
 using System.Collections.Generic;
 using BusinessDataModel.Entities.Setup;
 using BusinessDataModel.EntityBase;
 using System.Text;
using BusinessDataModel.Entities;

namespace RepositoryLayer.Repository.SEC_SA_Role
 {
	 public partial interface Isec_sa_roleRepository
	 {
		string AddUpdate(sec_sa_roleEntity sec_sa_role);
		List<sec_sa_roleEntity> GetByID(string id);
		string Delete(sec_sa_roleEntity sec_sa_role);
		GridEntity<sec_sa_roleEntity> GetGrid(GridOptions options);
	}
 }