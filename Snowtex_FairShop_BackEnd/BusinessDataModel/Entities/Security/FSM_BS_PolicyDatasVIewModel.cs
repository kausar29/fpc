using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessDataModel.Entities.Security
{
    public class FSM_BS_PolicyDatasViewModel
    {
        public int Id { get; set; }
        public DateTime EffectiveDate { get; set; }
        public decimal FixedAmount { get; set; }
        public int GrossSalaryYesNo { get; set; }
        public int SalaryPercent { get; set; }
        public int PFYesNo { get; set; }
        public int PFPercent { get; set; }
        public int? CategoryId { get; set; } = 0;
        public int? Active { get; set; } = 1;
        public int? CreatedBy { get; set; }
        public DateTime? CreatedOn { get; set; } = DateTime.Now;
        public int? LastModifiedBy { get; set; }
        public DateTime? LastModifiedOn { get; set; }
        public int? SsOgNo { get; set; } = 1;
        public string Comments { get; set; }
    }

}
