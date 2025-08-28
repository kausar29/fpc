using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.FairShopManagement.DeliveryPoint 
{
    public interface Ifsm_deliverypointRepository
    {
        Task<List<Dictionary<string, string>>> GetFSMDeliveryItem(int? NumberType, string MemberCardNumberOrEmpID, string InvoiceNumber);
    }
}
