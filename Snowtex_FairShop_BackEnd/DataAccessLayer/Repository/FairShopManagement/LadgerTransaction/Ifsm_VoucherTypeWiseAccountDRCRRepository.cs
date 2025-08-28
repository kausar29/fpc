using BusinessDataModel.Entities.FairShopManagement.LadgerTransaction;
using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.LadgerTransaction
{
    public partial interface Ifsm_VoucherTypeWiseAccountDRCRRepository
    {
        Task<Input_Output_Vm> AddUpdate(VoucherTypeWiseAccountDRCRData _addDataValue);
        Task<List<VoucherTypeWiseAccountDRCRDataVM>> GetVoucherTypeWiseAccountDRCRDatas(GridOptions options);
    }
}
