using BusinessDataModel.Entities;
using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;

namespace RepositoryLayer.Repository.SEC_Companys
{
    public partial interface Isec_companysRepository
    {
        string AddUpdate(sec_companysEntity sec_companys);
        List<sec_companysEntity> GetByID(string id);
        string Delete(sec_companysEntity sec_companys);
        GridEntity<sec_companysEntity> GetGrid(GridOptions options, string param1);        
    }
}
