using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;
namespace RepositoryLayer.Repository.SEC_Departments
{
    public partial interface Isec_departmentsRepository
    {
        string AddUpdate(sec_departmentsEntity sec_departments);
        List<sec_departmentsEntity> GetByID(string id);
        string Delete(sec_departmentsEntity sec_departments);
        GridEntity<sec_departmentsEntity> GetGrid(GridOptions options, string param1);

        
    }
    
}
