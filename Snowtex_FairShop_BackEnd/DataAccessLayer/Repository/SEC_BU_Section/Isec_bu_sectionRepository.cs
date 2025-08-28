using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;
using System.Threading.Tasks;

namespace RepositoryLayer.Repository.SEC_BU_Section
{
    public interface Isec_bu_sectionRepository
    {
        Task<string> AddUpdate (sec_bu_sectionEntity sec_section);
        List<sec_bu_sectionEntity> GetByID (string id);
        Task<string> Delete (sec_bu_sectionEntity sec_section);
        GridEntity<sec_bu_sectionEntity> GetGrid (GridOptions options, string param1);
    }
}
