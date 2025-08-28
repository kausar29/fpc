using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;
namespace RepositoryLayer.Repository.SEC_Unit
{
    public partial interface Isec_unitsRepository
    {
    
        GridEntity<sec_bu_unitEntity> GetGrid(GridOptions options, string param1);
        List<sec_bu_unitEntity> GetByID(string id);
        string AddUpdate(sec_bu_unitEntity sec_Unit);
        string Delete(sec_bu_unitEntity sec_unit);
    }
    
}
