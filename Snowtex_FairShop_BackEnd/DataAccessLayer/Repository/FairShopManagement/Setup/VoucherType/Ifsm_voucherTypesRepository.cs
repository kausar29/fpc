using BusinessDataModel.Entities.FairShopManagement.Setup;
using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.Setup.VoucherType
{
    public partial interface Ifsm_voucherTypesRepository
    {
        Task<Input_Output_Vm> AddUpdate(fsm_common_info _addDataValue);
        fsm_common_info GetByID(string id);
        Task<Input_Output_Vm> Delete(fsm_common_info _delDataValue);
        Task<GridEntity<fsm_common_info>> GetGrid(GridOptions options, string param1);
    }
}
