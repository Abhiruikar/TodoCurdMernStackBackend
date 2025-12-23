const User = require('../model/Usermodels')

const create = async (req, res) => {
    try {
        const userdate = new User(req.body);
        const savedata = await userdate.save()
        return res.status(200).json({ msg: 'User Create Succssesfully', savedata })


    } catch (error) {
        return res.status(500).json({ error })

    }
};

const getall = async (req, res) => {
    try {
        let Users = await User.find({})
        return res.status(200).json({ meg: 'data get Succesfully..', Users})


    } catch (error) {
        return res.status(500).json({ error })


    }

}

const getOne = async (req, res) => {
  try {
    const id = req.params.id
    const Existdata = await User.findById(id)

    if (!Existdata) {
      return res.status(404).json({ message: 'User not found' })
    }

    return res.status(200).json({msg:'data fetch succefully..', Existdata })

  } catch (error) {
    return res.status(500).json({ error })
  }
}


const Update = async (req, res) => {
    try {

        let id = req.params.id;

        const Updatedata = await User.findByIdAndUpdate(id, req.body, { new: true })
        return res.status(200).json({ meg: ' Update data Succesfully..', Updatedata })

    } catch (error) {
        return res.status(500).json({ error })


    }
}

const Deletedata = async (req, res) => {
    try {
        let id = req.params.id;
        const Deletdata = await User.findByIdAndDelete(id)
        return res.status(200).json({ meg: ' Delete data Succesfully..', Deletdata })



    } catch (error) {
        return res.status(500).json({ error })


    }
}

module.exports = { create, getall, getOne, Update,Deletedata }