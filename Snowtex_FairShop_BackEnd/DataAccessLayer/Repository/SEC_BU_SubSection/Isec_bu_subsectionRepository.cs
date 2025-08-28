using BusinessDataModel.Entities.Setup;
using BusinessDataModel.EntityBase;
using System;
using System.Collections.Generic;
using System.Text;

namespace RepositoryLayer.Repository.SEC_BU_SubSection
{
    public interface Isec_bu_subsectionRepository
    {
        string AddUpdate (sec_bu_subsectionEntity sec_subsection);
        List<sec_bu_subsectionEntity> GetByID (string id);
        string Delete (sec_bu_subsectionEntity sec_subsection);
        GridEntity<sec_bu_subsectionEntity> GetGrid (GridOptions options, string param1);
    }
}
