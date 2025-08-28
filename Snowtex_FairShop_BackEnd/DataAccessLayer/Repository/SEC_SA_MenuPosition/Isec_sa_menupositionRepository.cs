using BusinessDataModel.Entities.Security;
using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;

namespace RepositoryLayer.Repository.SEC_SA_MenuPosition
{
    public partial interface Isec_sa_menupositionRepository
    {
        string AddUpdate(sec_sa_menupositionEntity sec_sa_menuposition);
        List<sec_sa_menupositionEntity> GetByID(string id);
        string Delete(sec_sa_menupositionEntity sec_sa_menuposition);
        GridEntity<sec_sa_menupositionEntity> GetGrid(GridOptions options);

        
    }
}
