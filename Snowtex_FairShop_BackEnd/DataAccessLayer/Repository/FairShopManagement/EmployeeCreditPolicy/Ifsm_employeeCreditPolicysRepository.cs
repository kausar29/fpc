using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using BusinessDataModel.Entities.FairShopManagement;
using BusinessDataModel.EntityBase;


namespace RepositoryLayer.Repository.FairShopManagement.EmployeeCreditPolicy
{
    public partial interface Ifsm_employeeCreditPolicysRepository
    {
        Task<Input_Output_Vm> AddUpdate(fsm_sales_rates _addDataValue);
        fsm_sales_rates GetByID(string id);
        Task<Input_Output_Vm> Delete(fsm_sales_rates _delDataValue);
        Task<GridEntity<fsm_sales_rates>> GetGrid(GridOptions options, string param1);
    }
}
