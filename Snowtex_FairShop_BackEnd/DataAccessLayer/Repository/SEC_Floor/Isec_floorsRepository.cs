using BusinessDataModel.Entities;
using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;

namespace RepositoryLayer.Repository.SEC_Floor
{
    public partial interface Isec_floorsRepository
    {
        string AddUpdate(sec_bu_floorEntity sec_floors);
        List<sec_bu_floorEntity> GetByID(string id);
        string Delete(sec_bu_floorEntity sec_companys);
        GridEntity<sec_bu_floorEntity> GetGrid(GridOptions options, string param1);
    }
}
